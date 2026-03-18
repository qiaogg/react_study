import { useState } from 'react'
import { HashRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css'
import { Menu } from 'antd';
import menus from './pages';

// 内部包装组件，处理菜单点击跳转
function AppContent() {
    const navigate = useNavigate();
    const [current, setCurrent] = useState(menus[0]?.key || '/overview');

    // 菜单点击事件
    const onClick = (e: { key: string }) => {
        setCurrent(e.key);
        navigate(e.key);
    };

    return (
        <>
        <Menu
            mode="horizontal"
            selectedKeys={[current]}
            onClick={onClick}
            items={menus.map(item => ({
                key: item.key,
                label: item.label,
                icon: item.icon,
            }))}
        />
        <Routes>
            {menus.map(item => (
                <Route key={item.key} path={item.key} element={<item.Component />} />
            ))}
            <Route path="/" element={<Navigate to={menus[0]?.key} replace />} />
        </Routes>
        </>
    );
}

function App() {
    return (
        <HashRouter>
            <AppContent />
        </HashRouter>
    );
};

export default App