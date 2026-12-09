from django.urls import path, include, re_path
from .views import (
    MenuItemView, OrderView, OrderWithOrderItemsView,
    ManageOrderWithOrderItemsView, OrganisationWithUsersView,
    AuthenticationStatusView, LoginView, LogoutView, PublicOrderView
)
from rest_framework import routers


router = routers.DefaultRouter()
router.register('menu_items', MenuItemView, 'menu_item')
router.register('orders', OrderView, 'order')
router.register(
    'orders_with_order_items',
    OrderWithOrderItemsView,
    'order_with_order_items'
)
router.register(
    'manage_orders_with_order_items',
    ManageOrderWithOrderItemsView,
    'manage_order_with_order_items'
)
router.register(
    'organisations_with_users',
    OrganisationWithUsersView,
    'organisation_with_users'
)

urlpatterns = [
    path('api/', include(router.urls)),
    path('public/orders/<int:org_id>/', PublicOrderView.as_view(),
         name='public_orders'),
    path('auth/', include([
        re_path(r'^login/', LoginView.as_view(), name='login'),
        re_path(r'^status/$',
                AuthenticationStatusView.as_view(),
                name='status'),
        re_path(r'^logout/', LogoutView.as_view(), name='logout'),
    ]))
]
