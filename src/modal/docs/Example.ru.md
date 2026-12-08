## Пример

```tsx
import { Modal, useModalClose } from '@ensi-platform/admin-ui/modal';

const CancelButton = () => {
    const close = useModalClose();

    return (
        <Button type="button" variant="secondary" onClick={close}>
            Отмена
        </Button>
    );
};

<Modal open={open} onOpenChange={setOpen} size="md">
    <Modal.Header>
        <Modal.Title>Заголовок</Modal.Title>
        <Modal.CloseButton />
    </Modal.Header>
    <Modal.Body>Контент</Modal.Body>
    <Modal.Footer>
        <CancelButton />
        <Button type="button" onClick={() => {}}>
            Сохранить
        </Button>
    </Modal.Footer>
</Modal>
```
