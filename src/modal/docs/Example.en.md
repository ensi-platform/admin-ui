## Example

```tsx
import { Modal, useModalClose } from '@ensi-platform/admin-ui/modal';

const CancelButton = () => {
    const close = useModalClose();

    return (
        <Button type="button" variant="secondary" onClick={close}>
            Cancel
        </Button>
    );
};

<Modal open={open} onOpenChange={setOpen} size="md">
    <Modal.Header>
        <Modal.Title>Title</Modal.Title>
        <Modal.CloseButton />
    </Modal.Header>
    <Modal.Body>Content</Modal.Body>
    <Modal.Footer>
        <CancelButton />
        <Button type="button" onClick={() => {}}>
            Save
        </Button>
    </Modal.Footer>
</Modal>
```
