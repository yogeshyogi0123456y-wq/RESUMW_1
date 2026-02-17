import React from 'react';
import './Layout.css';

interface LayoutProps {
    children: React.ReactNode;
    secondaryPanel?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children, secondaryPanel }) => {
    return (
        <div className="layout-container">
            <main className="primary-workspace">
                <div className="workspace-content">
                    {children}
                </div>
            </main>
            {secondaryPanel && (
                <aside className="secondary-panel">
                    {secondaryPanel}
                </aside>
            )}
        </div>
    );
};
