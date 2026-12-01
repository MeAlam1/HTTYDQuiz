import {useEffect, useRef} from "react";

export default function Dialog({open, onClose, titleId, className = "", closedBy = "closerequest", children}) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            className={`dialog ${className}`.trim()}
            aria-labelledby={titleId}
            closedby={closedBy}
            onClose={onClose}
        >
            {open ? children : null}
        </dialog>
    );
}
