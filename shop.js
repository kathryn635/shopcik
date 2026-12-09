class Shop {
    constructor(items = [], users = []) {
        this.items = items;
        this.users = users;
        this.currentUser = null;
        this.purchases = []; // {itemId, userId }
    }
async load(url) {
    let data;
    try {
        data = localStorage.getItem("shop");
        if (data) {
            data = JSON.parse(data);
        } else {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`${response.status}: ${response.statusText}`);
            }
            data = await response.json();
        }

        localStorage.setItem("shop", JSON.stringify(data));
        this.items = data.items;
        this.users = data.users;
        this.purchases = data.purchases;
        // console.log(data);
    } catch (err) {
        console.log(`Error: ${err.message}`);
    }
}

save() {
    localStorage.setItem("shop", JSON.stringify({
        itens: this.items,
        users:this.users,
        purchases: this.purchases,
        userId: this.currentUser ? this.currentUser.id : null,
    }))
}

    login(data) {
        const user = this.users.find(u => u.login === data.login && u.password === data.password);
        console.log(this.users, user);
        
        if (!user) throw new Error("Не верный логин или пароль");
        this.currentUser = user;
        this.save();
        return user;
        
    }

    logout() {
        this.currentUser = null;
        this.save();
    }

    addItem(data) {
        const errors = [];
        const name = String(data.name ?? "").trim();
        const price = Number(data.price);
        if (name.length < 2) errors.push("Название: минимум 2 символа");
        if (!Number.isFinite(price) || price <= 0) errors.push("Цена: число больше 0");
        if (errors.length) throw new Error(errors.join(".<br>"));
        //  { id: 3, name: "Груши", price: 250, inStock: false },
        const item = {
            id: Math.max(0, ...this.items.map(i => i.id)) + 1,
            name,
            price,
            inStock: data.inStock,
        };
        this.items.push(item);
        this.save();
        return item;
        
    }

    find({ query = "", sortKey = null, sortDir = 1 } = {}) {
        const q = query.trim().toLocaleLowerCase();
        let list = this.items.filter(item => item.name.toLocaleLowerCase().includes(q));

        if (sortKey) {
            list = [...list].sort((a, b) => {
                const valA = a[sortKey], valB = b[sortKey];
                const cmp = typeof valA === "string"
                    ? valA.localeCompare(valB, "ru")
                    : valA - valB;
                return cmp * sortDir;
            })
        }

        return list;
    }

    buy(id) {
        console.log(id);
        

        const item = this.items.find(item => item.id === id);
        if (!item) {
            throw new Error("Товар не найден");
        }
        
        if (!item.inStock) {
            throw new Error("Товара нет в наличии");
        }

        this.purchases.push({itemId: id, userId: this.currentUser.id});

        item.inStock = false;
        this.save();
        
        return item;
    }

    getMine() {
        if (!this.currentUser) return [];
        return this.purchases
            .filter(p => p.userId === this.currentUser.id)
            .map(p => this.items.find(i => i.id === p.itemId))
    }


    returnItem(id) {
        if (!this.currentUser) throw new Error("Авторизуйтесь, чтобы вернуть товар.");
        const index = this.purchases.findIndex(
            p => p.itemId === id && p.userId === this.currentUser.id
        );

        if (index === -1) throw new Error(`Вы не покупали данный товар: ${this.items.find(i => i.id === id).name}`);
        this.purchases.splice(index, 1);
        this.items.find(i => i.id === id).inStock = true;
        this.save();
    }   
}