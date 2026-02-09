import React from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

function PWAReloadPrompt() {
    const {
        offlineReady: [offlineReady, setOfflineReady],
        needUpdate: [needUpdate, setNeedUpdate],
        updateServiceWorker,
    } = useRegisterSW({
        onRegistered(r) {
            console.log('SW Registered: ' + r)
        },
        onRegisterError(error) {
            console.log('SW registration error', error)
        },
    })

    const close = () => {
        setOfflineReady(false)
        setNeedUpdate(false)
    }

    return (
        <div className="pwa-toast-container">
            {(offlineReady || needUpdate) && (
                <div className="pwa-toast glass">
                    <div className="pwa-message">
                        {offlineReady ? (
                            <span>App ready to work offline</span>
                        ) : (
                            <span>New content available, click on reload button to update.</span>
                        )}
                    </div>
                    <div className="pwa-actions">
                        {needUpdate && (
                            <button className="pwa-reload" onClick={() => updateServiceWorker(true)}>
                                Reload
                            </button>
                        )}
                        <button className="pwa-close" onClick={() => close()}>
                            Close
                        </button>
                    </div>
                </div>
            )}
            <style jsx>{`
        .pwa-toast-container {
          position: fixed;
          bottom: calc(var(--nav-height) + 16px);
          right: 16px;
          z-index: 20000;
          pointer-events: none;
        }
        .pwa-toast {
          pointer-events: auto;
          padding: 16px;
          border-radius: 12px;
          box-shadow: var(--shadow-lg);
          max-width: 300px;
          border: 1px solid var(--primary);
        }
        .pwa-message {
          font-size: 13px;
          margin-bottom: 12px;
          font-weight: 500;
        }
        .pwa-actions {
          display: flex;
          gap: 8px;
        }
        .pwa-actions button {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }
        .pwa-reload {
          background: var(--primary);
          color: white;
        }
        .pwa-close {
          background: #f1f5f9;
          color: #64748b;
        }
      `}</style>
        </div>
    )
}

export default PWAReloadPrompt
