import React from 'react';
import './TopBar.css';

interface TopBarProps {
    projectName: string;
    currentStep: number;
    totalSteps: number;
    status: 'Not Started' | 'In Progress' | 'Shipped';
}

export const TopBar: React.FC<TopBarProps> = ({ projectName, currentStep, totalSteps, status }) => {
    return (
        <div className="top-bar">
            <div className="top-bar-left">
                <span className="project-name">{projectName}</span>
            </div>
            <div className="top-bar-center">
                <span className="progress-indicator">Step {currentStep} / {totalSteps}</span>
            </div>
            <div className="top-bar-right">
                <span className={`status-badge status-${status.toLowerCase().replace(' ', '-')}`}>
                    {status}
                </span>
            </div>
        </div>
    );
};
