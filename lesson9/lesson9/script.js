const catalog = {
    name: "Каталог товаров",
    items: [
        {
            name: "Мойки",
            items: [
                {
                    name: "Ulgran",
                    items: [{ name: "Smth" }, { name: "Smth" }],
                },
                { name: "Vigro Mramor" },
                {
                    name: "Handmade",
                    items: [{ name: "Smth" }, { name: "Smth" }],
                },
                { name: "Vigro Glass" },
            ],
        },
        {
            name: "Фильтры",
            items: [
                {
                    name: "Ulgran",
                    items: [{ name: "Smth" }, { name: "Smth" }],
                },
                { name: "Vigro Mramor" },
            ],
        },
    ],
};

function createIcon(className, src) {
    const icon = document.createElement("img");
    icon.className = className;
    icon.src = src;
    icon.alt = "";
    return icon;
}

function renderItem({ name, items }) {
    const item = document.createElement("li");
    item.className = "list-item";

    const hasChildren = Boolean(items?.length);
    const row = document.createElement(hasChildren ? "button" : "div");
    row.className = "list-item__inner";

    if (hasChildren) {
        row.type = "button";
        row.dataset.toggle = "";
        row.setAttribute("aria-expanded", "true");
        row.append(createIcon("list-item__arrow", "img/chevron-down.png"));
    }

    const label = document.createElement("span");
    label.textContent = name;
    row.append(createIcon("list-item__folder", "img/folder.png"), label);
    item.append(row);

    if (hasChildren) {
        const children = document.createElement("ul");
        children.className = "list-item__items";

        for (const child of items) {
            children.append(renderItem(child));
        }

        item.append(children);
    }

    return item;
}

const menu = document.querySelector("#list-items");
const rootList = document.createElement("ul");
rootList.className = "list-items";
rootList.append(renderItem(catalog));
menu.append(rootList);

menu.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-toggle]");
    if (!button || !menu.contains(button)) {
        return;
    }

    const wasExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!wasExpanded));
    button.nextElementSibling.hidden = wasExpanded;
});
