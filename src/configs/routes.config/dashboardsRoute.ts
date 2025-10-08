import { ADMIN, USER } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const dashboardsRoute: Routes = {
    '/dashboards/authenticationAndAuthorization': {
        key: 'dashboard.authenticationAndAuthorization',
        authority: [ADMIN, USER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/dashboards/userManagement': {
        key: 'dashboard.userManagement',
        authority: [ADMIN, USER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/dashboards/vendorManagement': {
        key: 'dashboard.vendorManagement',
        authority: [ADMIN, USER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/dashboards/inventoryManagement': {
        key: 'dashboard.inventoryManagement',
        authority: [ADMIN, USER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/dashboards/transactionsManagement': {
        key: 'dashboard.transactionsManagement',
        authority: [ADMIN, USER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/dashboards/ordersManagement': {
        key: 'dashboard.ordersManagement',
        authority: [ADMIN, USER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/dashboards/reportingAndAnalytics': {
        key: 'dashboard.reportingAndAnalytics',
        authority: [ADMIN, USER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
}

export default dashboardsRoute
