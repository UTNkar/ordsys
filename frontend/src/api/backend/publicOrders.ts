import type { PublicOrder } from '../../@types';
import backendBaseApi from './backend';

const publicOrdersApi = backendBaseApi.injectEndpoints({
  endpoints: (build) => ({
    getPublicOrders: build.query<PublicOrder[], string>({
      query: (orgId) => `/public/orders/${orgId}/`,
    }),
  }),
  overrideExisting: true,
});

export const { useGetPublicOrdersQuery } = publicOrdersApi;