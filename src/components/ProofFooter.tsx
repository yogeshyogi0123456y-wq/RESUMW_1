import React from 'react';
import { CheckSquare, Square } from 'lucide-react';
import './ProofFooter.css';

interface ChecklistItem {
    id: string;
    label: string;
    completed: boolean;
}

interface ProofFooterProps {
    items: ChecklistItem[];
}

export const ProofFooter: React.FC<ProofFooterProps> = ({ items }) => {
    return (
        <footer className="proof-footer">
            <div className="proof-container">
                <span className="proof-label">Final Verification</span>
                <div className="checklist-grid">
                    {items.map((item) => (
                        <div key={item.id} className="checklist-item">
                            {item.completed ? (
                                <CheckSquare size={16} className="icon-success" />
                            ) : (
                                <Square size={16} className="icon-pending" />
                            )}
                            <span className={item.completed ? 'label-completed' : ''}>{item.label}</span>
                        </div>
                    ))}
                </div>
                <div className="proof-input-container">
                    <input type="text" placeholder="Enter proof (URL, hash, or result)..." className="proof-input" />
                </div>
            </div>
        </footer>
    );
};
