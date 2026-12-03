
const categoryLabels = {
    tents: 'Tents',
    backpacks: 'Backpacks',
    'sleeping-bags': 'Sleeping Bags',
    hammocks: 'Hammocks',
};

export default function renderBreadcrumb(category, count = null) {
    const breadcrumb = document.getElementById('breadcrumb');

    if (!breadcrumb || !categoryLabels[category]) return;

    const label = categoryLabels[category];

    breadcrumb.replaceChildren();

    const link = document.createElement('a');

    link.href = `../product_listing/index.html?category=${encodeURIComponent(category)}`;

    link.textContent = label;

    breadcrumb.appendChild(link);

    if (count !== null) {
        const itemCount = document.createElement('span');

        itemCount.textContent =
            `\u2192 (${count} ${count === 1 ? 'item' : 'items'})`;

        breadcrumb.appendChild(itemCount);
    }

    breadcrumb.hidden = false;
}
