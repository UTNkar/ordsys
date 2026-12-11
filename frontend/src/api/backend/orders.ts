import type { PatchCollection, Recipe } from '@reduxjs/toolkit/dist/query/core/buildThunks';
import type { PromiseWithKnownReason } from '@reduxjs/toolkit/dist/query/core/buildMiddleware/types';
import type { Order, OrderItem, PublicOrder } from '../../@types';
import { DatabaseChangeType, OrderStatus } from '../../@types';

import backendBaseApi from './backend';
import createWebsocket from './utils';

type OrderItemPostData = {
  menu: number,
  quantity: number,
  special_requests?: string
};
type OrderPostData = {
  customer_number: string,
  note: string,
  beverages_only: boolean,
  order_items: OrderItemPostData[]
};
type OrderWithoutItems = Exclude<Order, OrderItem[]>;

type WebsocketMessage = {
  model_name: string,
  payload: unknown,
  type: string,
};

function listenForOrderUpdates(
  _arg: string,
  { cacheDataLoaded, cacheEntryRemoved, updateCachedData }: {
    cacheDataLoaded: PromiseWithKnownReason<
    { data: Order[], meta: unknown },
    Error & { message: 'Promise never resolved before cacheEntryRemoved.' }>,
    cacheEntryRemoved: Promise<void>,
    updateCachedData: (updateRecipe: Recipe<Order[]>) => PatchCollection,
  },
) {
  const websocket = createWebsocket();
  websocket.addEventListener('open', () => {
    websocket.send(JSON.stringify({ models: ['backend.Order'] }));
  }, { once: true, passive: true });
  cacheDataLoaded.then(() => {
    websocket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data as string) as WebsocketMessage;
      if (message.model_name === 'Order') {
        const order = message.payload as Order;
        const changeType = message.type as DatabaseChangeType;
        updateCachedData((draft) => {
          if (changeType === DatabaseChangeType.CREATE) {
            draft.push(order);
          } else {
            const index = draft.findIndex((o) => o.id === order.id);
            if (index === -1) {
              return;
            }
            if (changeType === DatabaseChangeType.UPDATE) {
              if (order.status !== OrderStatus.DELIVERED) {
                // Immer drafts must be mutated in place
                // eslint-disable-next-line no-param-reassign
                draft[index] = order;
              } else {
                draft.splice(index, 1);
              }
            } else {
              draft.splice(index, 1);
            }
          }
        });
      }
    }, { passive: true });
  }).catch(() => { /* no-op */ });
  cacheEntryRemoved.then(() => websocket.close()).catch(() => { /* no-op */ });
}

const ordersApi = backendBaseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrders: build.query<OrderWithoutItems[], string>({
      query: (queryParams) => `/api/orders/${queryParams}`,
      onCacheEntryAdded: listenForOrderUpdates,
    }),
    getOrdersWithItems: build.query<Order[], string>({
      query: (queryParams) => `/api/orders_with_order_items/${queryParams}`,
      onCacheEntryAdded: listenForOrderUpdates,
    }),
    createOrder: build.mutation<Order[], OrderPostData[]>({
      query: (body) => ({
        url: '/api/manage_orders_with_order_items/',
        method: 'POST',
        body,
      }),
    }),
    deleteOrder: build.mutation<undefined, number>({
      query: (orderId) => ({
        url: `/api/orders/${orderId}/`,
        method: 'DELETE',
      }),
    }),
    updateOrder: build.mutation<Order, { orderId: number, body: object }>({
      query: ({ orderId, body }) => ({
        url: `/api/orders/${orderId}/`,
        method: 'PATCH',
        body,
      }),
    }),
    updateOrderContents: build.mutation<Order, { orderId: number, body: object }>({
      query: ({ orderId, body }) => ({
        url: `/api/manage_orders_with_order_items/${orderId}/`,
        method: 'PATCH',
        body,
      }),
    }),
    getPublicOrders: build.query<PublicOrder[], string>({
      query: (orgId) => `/public/orders/${orgId}/`,
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetOrdersQuery,
  useGetOrdersWithItemsQuery,
  useLazyGetOrdersWithItemsQuery,
  useCreateOrderMutation,
  useDeleteOrderMutation,
  useUpdateOrderMutation,
  useUpdateOrderContentsMutation,
  useGetPublicOrdersQuery,
} = ordersApi;
