import { Post } from "../services/api.js";

interface ShowPostEvent extends CustomEvent {
    detail: Post;
}

export class PopupInfo extends HTMLElement {
    private shadow: ShadowRoot;

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();
        window.addEventListener("show-post", (e: Event) => {
            const customEvent = e as ShowPostEvent;
            this.update(customEvent.detail);
        });
    }

    update(post: Post | undefined) {
        if (!post) return;

        this.shadow.getElementById("popup")!.style.display = "block";
        this.shadow.getElementById("title")!.textContent = post.title;
        this.shadow.getElementById("body")!.textContent = post.body;
        this.shadow.getElementById("views")!.textContent = "Перегляди: " + post.views;
    }

    close() {
        this.shadow.getElementById("popup")!.style.display = "none";
    }

    render() {
        this.shadow.innerHTML = `
            <style>
                #popup {
                    display:none;
                    position:fixed;
                    top:20%;
                    left:50%;
                    transform:translateX(-50%);
                    background:#fff;
                    padding:20px;
                    border:1px solid #aaa;
                    border-radius:8px;
                    width:300px;
                    box-shadow:0 0 10px rgba(0,0,0,0.3);
                }
                #close { cursor:pointer; color:red; }
            </style>

            <div id="popup">
                <div id="close">[X] Закрити</div>
                <h3 id="title"></h3>
                <p id="body"></p>
                <p id="views"></p>
            </div>
        `;

        this.shadow.getElementById("close")!
            .addEventListener("click", () => this.close());
    }
}

customElements.define("popup-info", PopupInfo);
