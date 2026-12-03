import styles from './styles.module.css';

export interface ISortablePreviewProps {
    /** The painted row the drag started from. */
    source: HTMLElement;
}

/** Elevated copy of the dragged row. The drag bitmap is taken from this element. */
export const SortablePreview = ({ source }: ISortablePreviewProps) => {
    const clone = source.cloneNode(true) as HTMLElement;

    clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));

    return (
        <div
            className={styles.root}
            style={{ width: source.offsetWidth || undefined }}
            ref={node => {
                if (node) {
                    node.innerHTML = clone.innerHTML;
                }
            }}
        />
    );
};

SortablePreview.displayName = 'Sortable.Preview';
