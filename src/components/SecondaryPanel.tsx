import React from 'react';
import { Copy, Terminal, CheckCircle, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { Button } from './Button';
import './SecondaryPanel.css';

interface SecondaryPanelProps {
    stepExplanation: string;
    promptText: string;
}

export const SecondaryPanel: React.FC<SecondaryPanelProps> = ({ stepExplanation, promptText }) => {
    return (
        <div className="panel-content">
            <div className="step-explanation">
                <h3 className="panel-title">Context</h3>
                <p className="panel-text">{stepExplanation}</p>
            </div>

            <div className="prompt-box">
                <div className="prompt-header">
                    <span className="prompt-label">Copyable Prompt</span>
                    <button className="icon-btn" onClick={() => navigator.clipboard.writeText(promptText)}>
                        <Copy size={14} />
                    </button>
                </div>
                <pre className="prompt-content">{promptText}</pre>
            </div>

            <div className="panel-actions">
                <Button variant="secondary" onClick={() => { }}>
                    <Terminal size={14} style={{ marginRight: '8px' }} />
                    Build in Lovable
                </Button>
                <div className="action-grid">
                    <Button variant="secondary" className="small-action">
                        <CheckCircle size={14} style={{ marginRight: '8px' }} />
                        It Worked
                    </Button>
                    <Button variant="secondary" className="small-action">
                        <AlertCircle size={14} style={{ marginRight: '8px' }} />
                        Error
                    </Button>
                </div>
                <Button variant="secondary" onClick={() => { }}>
                    <ImageIcon size={14} style={{ marginRight: '8px' }} />
                    Add Screenshot
                </Button>
            </div>
        </div>
    );
};
