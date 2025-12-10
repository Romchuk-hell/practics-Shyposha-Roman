import { getPosts, Post } from "../services/api.js";

export class PostsTable extends HTMLElement {
    private shadow: ShadowRoot;
    private posts: Post[] = [];

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
        this.posts = await getPosts();
        this.render();
        this.addListeners();
    }

    addListeners() {
        this.shadow.querySelectorAll("tr[data-id]").forEach(row => {
            row.addEventListener("click", () => {
                const id = parseInt(row.getAttribute("data-id") || "0", 10);
                const post = this.posts.find(p => p.id === id);

                if (post) {
                    this.dispatchEvent(new CustomEvent("show-post", {
                        detail: post,
                        bubbles: true,
                        composed: true
                    }));
                }
            });
        });
    }

    render() {
        this.shadow.innerHTML = `
            <style>
                table { width:100%; border-collapse: collapse; }
                td, th { border:1px solid #ccc; padding:8px; cursor:pointer; }
                tr:hover { background:#f0f0f0; }
            </style>

            <table>
                <thead>
                    <tr>
                        <th>Заголовок</th>
                        <th>Текст</th>
                        <th>Перегляди</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.posts.map(p => `
                        <tr data-id="${p.id}">
                            <td>${p.title}</td>
                            <td>${p.body.substring(0, 50)}...</td>
                            <td>${p.views}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        `;
    }
}

customElements.define("posts-table", PostsTable);
