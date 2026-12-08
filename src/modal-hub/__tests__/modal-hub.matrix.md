# ModalHub

| Scenario                                 | Proof                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------ |
| Open, close, stack, Escape, focus return | `use-modal.test.tsx`                                                     |
| `useModalClose` in hub dialog empties stack after exit | `use-modal.test.tsx` `it('closes via useModalClose inside the hub dialog...')` |
| Lazy open and raced loads                | `use-modal-async.test.tsx`                                               |
| Empty hub axe                            | `modal-hub.test.tsx` `it('has no axe violations when no modal is open')` |
| Dialog geometry                          | n/a — jsdom has no layout; open/close is covered by the hook tests       |
