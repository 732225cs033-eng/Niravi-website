from flask import Flask, render_template, request, redirect, url_for, session
import sqlite3

app = Flask(__name__)
app.secret_key = "niravi-secret-key"

# Initialize the database
def init_db():
    conn = sqlite3.connect("users.db")
    c = conn.cursor()
    c.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)
    c.execute("""
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            order_number TEXT NOT NULL,
            product_name TEXT NOT NULL,
            price INTEGER NOT NULL,
            order_date TEXT NOT NULL,
            status TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

init_db()

@app.route("/")
def splash():
    return render_template("splash.html")


@app.route("/home")
def home():
    return render_template(
        "home.html",
        user_name=session.get("user_name"),
        user_email=session.get("user_email")
    )

@app.route("/collections")
def collections():
    return render_template("collections.html")

@app.route("/gallery")
def gallery():
    return render_template("gallery.html")

@app.route("/customize")
def customize():
    return render_template("customize.html")

@app.route("/cart")
def cart():
    return render_template("cart.html")

@app.route("/checkout")
def checkout():
    return render_template("checkout.html")

@app.route("/payment")
def payment():
    return render_template("payment.html")

@app.route("/success")
def success():
    return render_template("success.html")

@app.route("/orders")
def orders():
    if "user_id" not in session:
        return redirect(url_for("login"))

    conn = sqlite3.connect("users.db")
    c = conn.cursor()

    c.execute(
        "SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC",
        (session["user_id"],)
    )

    user_orders = c.fetchall()

    conn.close()

    return render_template(
        "orders.html",
        user_name=session.get("user_name"),
        user_email=session.get("user_email"),
        orders=user_orders
    )

    return render_template(
        "orders.html",
        user_name=session.get("user_name"),
        user_email=session.get("user_email")
    )

@app.route("/wishlist")
def wishlist():
    if "user_id" not in session:
        return redirect(url_for("login"))

    return render_template("wishlist.html")

@app.route("/profile")
def profile():
    if "user_id" not in session:
        return redirect(url_for("login"))

    return render_template(
        "profile.html",
        user_name=session.get("user_name"),
        user_email=session.get("user_email")
    )

@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route("/faq")
def faq():
    return render_template("faq.html")

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":

        email = request.form["email"]
        password = request.form["password"]

        conn = sqlite3.connect("users.db", timeout=10)
        c = conn.cursor()

        c.execute(
            "SELECT * FROM users WHERE email = ? AND password = ?",
            (email, password)
        )

        user = c.fetchone()

        conn.close()

        if user:
          session["user_id"] = user[0]
          session["user_name"] = user[1]
          session["user_email"] = user[2]

          return redirect(url_for("home"))

        return "Invalid email or password!"

    return render_template("login.html")


@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":

        name = request.form["name"]
        email = request.form["email"]
        password = request.form["password"]
        confirm_password = request.form["confirm_password"]

        if password != confirm_password:
            return "Passwords do not match!"

        conn = sqlite3.connect("users.db", timeout=10)
        c = conn.cursor()

        c.execute(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            (name, email, password)
        )

        conn.commit()
        conn.close()

        return redirect(url_for("home"))

    return render_template("register.html")

if __name__ == "__main__":
    init_db()
    app.run(debug=True)

