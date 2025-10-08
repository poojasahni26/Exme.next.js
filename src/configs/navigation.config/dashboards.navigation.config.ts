import { DASHBOARDS_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
import { ADMIN, USER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const dashboardsNavigationConfig: NavigationTree[] = [
    {
        key: 'dashboard',
        path: '',
        title: 'Dashboard',
        translateKey: 'nav.dashboard.dashboard',
        icon: 'dashboard',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [ADMIN, USER],
        meta: {
            horizontalMenu: {
                layout: 'default',
            },
        },
        subMenu: [
            {
                key: 'dashboard.authenticationAndAuthorization',
                path: `${DASHBOARDS_PREFIX_PATH}/authenticationAndAuthorization`,
                title: ' Authentication and authorization',
                translateKey: ' Authentication and authorization',
                icon: 'dashboardeauthorization',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
            {
                key: 'dashboard.userManagement',
                path: `${DASHBOARDS_PREFIX_PATH}/userManagement`,
                title: ' User management',
                translateKey: 'User Management',
                icon: 'dashboardecommerce',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
            {
                key: 'dashboard.vendorManagement',
                path: `${DASHBOARDS_PREFIX_PATH}/vendorManagement`,
                title: 'Vendor Management',
                translateKey: 'Vendor Management',
                icon: 'dashboardProject',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
            {
                key: 'dashboard.inventoryManagement',
                path: `${DASHBOARDS_PREFIX_PATH}/inventoryManagement`,
                title: 'Inventory Management',
                translateKey: 'Inventory Management',
                icon: 'dashboardMarketing',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
            {
                key: 'dashboard.transactionsManagement',
                path: `${DASHBOARDS_PREFIX_PATH}/transactionsManagement`,
                title: 'Transactions Management',
                translateKey: 'Transactions Management',
                icon: 'dashboardAnalytic',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
            {
                key: 'dashboard.ordersManagement',
                path: `${DASHBOARDS_PREFIX_PATH}/ordersManagement`,
                title: ' Orders Management',
                translateKey: 'Orders Management',
                icon: 'dashboardAnalytic',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
            {
                key: 'dashboard.reportingAndAnalytics',
                path: `${DASHBOARDS_PREFIX_PATH}/reportingAndAnalytics`,
                title: ' Reporting and Analytics',
                translateKey: 'Reporting and Analytics',
                icon: 'dashboardChatbar', // <-- change to your preferred icon name
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
        ],
    },
]

export default dashboardsNavigationConfig
