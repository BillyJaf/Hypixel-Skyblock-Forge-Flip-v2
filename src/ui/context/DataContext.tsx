import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BazaarPrice } from '../types/forge';
import { forgeableItems } from '../utils/forgeableItems';
import { fetchBazaarQuickStatus } from '../../api/getBazaar';
import { normalizeBazaarPrices } from '../utils/prices';
import { fetchAuctionLBINS } from '../../api/getAuction';
import {
  AuctionProgressContext,
  DataContext,
  type AuctionProgress,
  type Data,
  type FetchStatus,
} from './useData';

export type { Data };

const isAbortError = (error: unknown): boolean =>
  error instanceof DOMException && error.name === 'AbortError';

const getErrorMessage = (error: unknown, fallback: string): string =>
  error instanceof Error && error.message ? error.message : fallback;

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [bazaarPrices, setBazaarPrices] = useState<Record<string, BazaarPrice>>(
    {}
  );
  const [bazaarStatus, setBazaarStatus] = useState<FetchStatus>('loading');
  const [bazaarError, setBazaarError] = useState<string | null>(null);
  const [bazaarLastUpdated, setBazaarLastUpdated] = useState<number | null>(
    null
  );

  const [auctionLbins, setAuctionLbins] = useState<
    Record<string, number | null>
  >({});
  const [auctionStatus, setAuctionStatus] = useState<FetchStatus>('loading');
  const [auctionError, setAuctionError] = useState<string | null>(null);
  const [auctionLastUpdated, setAuctionLastUpdated] = useState<number | null>(
    null
  );
  const [auctionProgress, setAuctionProgress] =
    useState<AuctionProgress | null>(null);

  const bazaarControllerRef = useRef<AbortController | null>(null);
  const auctionControllerRef = useRef<AbortController | null>(null);
  const bazaarRequestIdRef = useRef(0);
  const auctionRequestIdRef = useRef(0);

  const startBazaarFetch = useCallback((): Promise<void> => {
    bazaarControllerRef.current?.abort();
    const controller = new AbortController();
    bazaarControllerRef.current = controller;
    const requestId = ++bazaarRequestIdRef.current;

    return fetchBazaarQuickStatus({
      signal: controller.signal,
    })
      .then((quickStatuses) => {
        if (
          controller.signal.aborted ||
          requestId !== bazaarRequestIdRef.current
        ) {
          return;
        }
        setBazaarPrices(normalizeBazaarPrices(quickStatuses));
        setBazaarStatus('success');
        setBazaarError(null);
        setBazaarLastUpdated(Date.now());
      })
      .catch((error: unknown) => {
        if (
          isAbortError(error) ||
          controller.signal.aborted ||
          requestId !== bazaarRequestIdRef.current
        ) {
          return;
        }
        const message = getErrorMessage(
          error,
          'Failed to fetch bazaar prices.'
        );
        console.error('Failed to fetch bazaar prices:', error);
        setBazaarStatus('error');
        setBazaarError(message);
      })
      .finally(() => {
        if (bazaarControllerRef.current === controller) {
          bazaarControllerRef.current = null;
        }
      });
  }, []);

  const refetchBazaar = useCallback(async () => {
    setBazaarStatus('loading');
    setBazaarError(null);
    return startBazaarFetch();
  }, [startBazaarFetch]);

  const startAuctionFetch = useCallback((): Promise<void> => {
    auctionControllerRef.current?.abort();
    const controller = new AbortController();
    auctionControllerRef.current = controller;
    const requestId = ++auctionRequestIdRef.current;

    return fetchAuctionLBINS({
      signal: controller.signal,
      onProgress: (loaded, total) => {
        if (
          controller.signal.aborted ||
          requestId !== auctionRequestIdRef.current
        ) {
          return;
        }
        setAuctionProgress({ loaded, total });
      },
    })
      .then((LBINs) => {
        if (
          controller.signal.aborted ||
          requestId !== auctionRequestIdRef.current
        ) {
          return;
        }
        setAuctionLbins(LBINs);
        setAuctionStatus('success');
        setAuctionError(null);
        setAuctionLastUpdated(Date.now());
        setAuctionProgress(null);
      })
      .catch((error: unknown) => {
        if (
          isAbortError(error) ||
          controller.signal.aborted ||
          requestId !== auctionRequestIdRef.current
        ) {
          return;
        }
        const message = getErrorMessage(
          error,
          'Failed to fetch auction LBINs.'
        );
        console.error('Failed to fetch auction LBINs:', error);
        setAuctionStatus('error');
        setAuctionError(message);
        setAuctionProgress(null);
      })
      .finally(() => {
        if (auctionControllerRef.current === controller) {
          auctionControllerRef.current = null;
        }
      });
  }, []);

  const refetchAuction = useCallback(async () => {
    setAuctionStatus('loading');
    setAuctionError(null);
    setAuctionProgress(null);
    return startAuctionFetch();
  }, [startAuctionFetch]);

  useEffect(() => {
    void startBazaarFetch();
    void startAuctionFetch();

    return () => {
      bazaarControllerRef.current?.abort();
      auctionControllerRef.current?.abort();
    };
  }, [startBazaarFetch, startAuctionFetch]);

  const dataValue = useMemo<Data>(
    () => ({
      catalog: forgeableItems,
      bazaarPrices,
      bazaarLoaded: bazaarLastUpdated !== null,
      bazaarStatus,
      bazaarError,
      bazaarLastUpdated,
      auctionLbins,
      auctionLoaded: auctionLastUpdated !== null,
      auctionStatus,
      auctionError,
      auctionLastUpdated,
      refetchBazaar,
      refetchAuction,
    }),
    [
      bazaarPrices,
      bazaarStatus,
      bazaarError,
      bazaarLastUpdated,
      auctionLbins,
      auctionStatus,
      auctionError,
      auctionLastUpdated,
      refetchBazaar,
      refetchAuction,
    ]
  );

  return (
    <DataContext.Provider value={dataValue}>
      <AuctionProgressContext.Provider value={auctionProgress}>
        {children}
      </AuctionProgressContext.Provider>
    </DataContext.Provider>
  );
};
