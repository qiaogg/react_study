
import React from 'react';
import urls from "../utils/urls";
import Overview from "./Overview";
import { AppstoreOutlined, MailOutlined } from '@ant-design/icons';
import User from './User';

const OverviewCmpt = React.lazy(() => import('../pages/Overview'));
const UserCmpt = React.lazy(() => import('../pages/User'));

/** 菜单定义 */
const menus: any[] = [
    {
        label: '菜单一1',
        key: urls.overview,
        icon: <MailOutlined />,
        Component: OverviewCmpt
    },
    {
        label: '菜单二',
        key: urls.user,
        icon: <AppstoreOutlined />,
        Component: UserCmpt
    },
];


export default menus;