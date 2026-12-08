## Example

```tsx
<AdminUiProvider>
    <ModalProvider>
        <App />
        <ModalHub />
    </ModalProvider>
</AdminUiProvider>
```

```tsx
const ConfirmModal = ({ open, onOpenChange, onExitComplete }: IModalHubItemProps) => (
    <Modal open={open} onOpenChange={onOpenChange} onExitComplete={onExitComplete}>
        …
    </Modal>
);

const { onOpenHandler } = useModal({ Component: ConfirmModal });
```

Form in the stack with `pending`:

```tsx
import { Modal, useModalClose } from '@ensi-platform/admin-ui/modal';

const EditDialogFooter = ({ pending, onSave }: { pending: boolean; onSave: (close: () => void) => void }) => {
    const close = useModalClose();

    return (
        <Modal.Footer>
            <Button type="button" variant="secondary" disabled={pending} onClick={close}>
                Cancel
            </Button>
            <Button loading={pending} type="button" onClick={() => onSave(close)}>
                Save
            </Button>
        </Modal.Footer>
    );
};

const EditDialog = ({ open, onOpenChange, onExitComplete, id }: IModalHubItemProps & { id: number }) => {
    const { save, pending } = useEditCommands(id);

    return (
        <Modal open={open} onOpenChange={onOpenChange} onExitComplete={onExitComplete} pending={pending}>
            <Modal.Body>…</Modal.Body>
            <EditDialogFooter pending={pending} onSave={close => save(values, { onSuccess: close })} />
        </Modal>
    );
};
```