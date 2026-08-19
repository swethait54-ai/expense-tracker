import { useState } from "react";

function ExpenseTracker() {
  const [expense, setExpense] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const [budget, setBudget] = useState(10000);
  const [expenses, setExpenses] = useState([]);

  const addExpense = (e) => {
    e.preventDefault();

    if (!expense || !amount) {
      alert("Please enter expense name and amount");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: expense,
      amount: Number(amount),
      category: category,
      date: new Date().toLocaleDateString(),
    };

    setExpenses([newExpense, ...expenses]);

    setExpense("");
    setAmount("");
    setCategory("Food");
  };

  const deleteExpense = (id) => {
    setExpenses(
      expenses.filter((item) => item.id !== id)
    );
  };

  const total = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const remaining = budget - total;

  const percentage =
    budget > 0 ? Math.min((total / budget) * 100, 100) : 0;

  const getCategoryTotal = (name) => {
    return expenses
      .filter((item) => item.category === name)
      .reduce((sum, item) => sum + item.amount, 0);
  };

  const foodTotal = getCategoryTotal("Food");
  const travelTotal = getCategoryTotal("Travel");
  const shoppingTotal = getCategoryTotal("Shopping");
  const educationTotal = getCategoryTotal("Education");
  const otherTotal = getCategoryTotal("Other");

  const editBudget = () => {
    const newBudget = prompt(
      "Enter your monthly budget:",
      budget
    );

    if (newBudget && Number(newBudget) > 0) {
      setBudget(Number(newBudget));
    }
  };

  return (
    <div className="dashboard">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="brand">

          <div className="brand-icon">
            ₹
          </div>

          <div>
            <h2>
              Expense<span>Flow</span>
            </h2>

            <p>
              Smart Expense Manager
            </p>
          </div>

        </div>


        <div className="nav-links">

          <span className="active-nav">
            Dashboard
          </span>

          <span>
            Transactions
          </span>

          <span>
            Categories
          </span>

          <span>
            Reports
          </span>

        </div>


        <div className="profile">

          <div className="profile-icon">
            S
          </div>

          <div>
            <strong>
              My Account
            </strong>

            <small>
              Personal
            </small>
          </div>

        </div>

      </nav>


      {/* WELCOME */}

      <section className="welcome-section">

        <div>

          <p className="welcome-small">
            WELCOME BACK 👋
          </p>

          <h1>
            Manage your money,
            <br />
            <span>
              smarter every day.
            </span>
          </h1>

          <p className="welcome-text">
            Keep track of your expenses and stay in
            control of your daily spending.
          </p>

        </div>

        <div className="welcome-icon">
          💰
        </div>

      </section>


      {/* SUMMARY */}

      <section className="stats-grid">

        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon blue-icon">
              ₹
            </div>

            <span>
              Total Spent
            </span>

          </div>

          <h2 className="blue-text">
            ₹{total.toFixed(2)}
          </h2>

          <p>
            Overall expenses
          </p>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon purple-icon">
              📊
            </div>

            <span>
              Transactions
            </span>

          </div>

          <h2 className="purple-text">
            {expenses.length}
          </h2>

          <p>
            Total transactions
          </p>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon green-icon">
              🍔
            </div>

            <span>
              Food
            </span>

          </div>

          <h2 className="green-text">
            ₹{foodTotal.toFixed(2)}
          </h2>

          <p>
            Food expenses
          </p>

        </div>


        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon orange-icon">
              🚗
            </div>

            <span>
              Travel
            </span>

          </div>

          <h2 className="orange-text">
            ₹{travelTotal.toFixed(2)}
          </h2>

          <p>
            Travel expenses
          </p>

        </div>


        {/* MONTHLY BUDGET */}

        <div className="budget-card">

          <div className="budget-heading">

            <div>
              <p className="box-label">
                MONTHLY PLAN
              </p>

              <h2>
                Monthly Budget
              </h2>
            </div>

            <button
              className="edit-budget"
              onClick={editBudget}
            >
              ✏ Edit
            </button>

          </div>


          <div className="budget-row">

            <span>
              Budget
            </span>

            <strong>
              ₹{budget.toFixed(2)}
            </strong>

          </div>


          <div className="budget-row">

            <span>
              Spent
            </span>

            <strong className="spent-text">
              ₹{total.toFixed(2)}
            </strong>

          </div>


          <div className="budget-progress">

            <div
              className="budget-progress-fill"
              style={{
                width: `${percentage}%`,
              }}
            ></div>

          </div>


          <div className="budget-percentage">
            {percentage.toFixed(0)}% used
          </div>


          <div
            className={
              remaining >= 0
                ? "remaining-box"
                : "remaining-box danger"
            }
          >

            <span>
              💳 Remaining
            </span>

            <strong>
              ₹{Math.abs(remaining).toFixed(2)}
            </strong>

          </div>


          <p className="budget-message">

            {remaining >= 0
              ? "✓ You are within your budget. Keep going!"
              : "⚠ You have exceeded your monthly budget."}

          </p>

        </div>

      </section>


      {/* MAIN CONTENT */}

      <section className="content-grid">


        {/* ADD EXPENSE */}

        <div className="box">

          <div className="box-heading">

            <div>

              <p className="box-label">
                QUICK ACTION
              </p>

              <h2>
                Add New Expense
              </h2>

            </div>

            <div className="heading-icon">
              +
            </div>

          </div>


          <form onSubmit={addExpense}>

            <label>
              Expense Name
            </label>

            <input
              type="text"
              placeholder="Eg. Lunch, Bus ticket..."
              value={expense}
              onChange={(e) =>
                setExpense(e.target.value)
              }
            />


            <label>
              Amount
            </label>

            <div className="amount-input">

              <span>
                ₹
              </span>

              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value)
                }
              />

            </div>


            <label>
              Category
            </label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >

              <option>
                Food
              </option>

              <option>
                Travel
              </option>

              <option>
                Shopping
              </option>

              <option>
                Education
              </option>

              <option>
                Other
              </option>

            </select>


            <button className="add-expense-btn">
              + Add Expense
            </button>

          </form>

        </div>


        {/* SPENDING SUMMARY */}

        <div className="box">

          <div className="box-heading">

            <div>

              <p className="box-label">
                OVERVIEW
              </p>

              <h2>
                Spending Summary
              </h2>

            </div>

            <div className="heading-icon">
              📊
            </div>

          </div>


          <CategoryBar
            icon="🍔"
            name="Food"
            amount={foodTotal}
            total={total}
          />

          <CategoryBar
            icon="🚗"
            name="Travel"
            amount={travelTotal}
            total={total}
          />

          <CategoryBar
            icon="🛍️"
            name="Shopping"
            amount={shoppingTotal}
            total={total}
          />

          <CategoryBar
            icon="📚"
            name="Education"
            amount={educationTotal}
            total={total}
          />

          <CategoryBar
            icon="📌"
            name="Other"
            amount={otherTotal}
            total={total}
          />


          <div className="tip-box">
            💡 <strong>Tip:</strong> Track every small
            expense to understand your spending habits
            better.
          </div>

        </div>

      </section>


      {/* TRANSACTIONS */}

      <section className="box transactions-box">

        <div className="transaction-header">

          <div>

            <p className="box-label">
              ACTIVITY
            </p>

            <h2>
              Recent Transactions
            </h2>

          </div>

          <span className="transaction-count">
            {expenses.length} items
          </span>

        </div>


        {expenses.length === 0 ? (

          <div className="empty-state">

            <div className="empty-icon">
              🧾
            </div>

            <h3>
              No transactions yet
            </h3>

            <p>
              Add your first expense to see it here.
            </p>

          </div>

        ) : (

          <div className="transactions-list">

            {expenses.map((item) => (

              <div
                className="transaction"
                key={item.id}
              >

                <div className="transaction-left">

                  <div className="transaction-icon">

                    {item.category === "Food"
                      ? "🍔"
                      : item.category === "Travel"
                      ? "🚗"
                      : item.category === "Shopping"
                      ? "🛍️"
                      : item.category === "Education"
                      ? "📚"
                      : "📌"}

                  </div>


                  <div>

                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      {item.category} • {item.date}
                    </p>

                  </div>

                </div>


                <div className="transaction-right">

                  <strong>
                    ₹{item.amount.toFixed(2)}
                  </strong>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteExpense(item.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>


      {/* FOOTER */}

      <footer>

        <p>
          ExpenseFlow © 2026 • Built with React
        </p>

      </footer>

    </div>
  );
}


/* CATEGORY BAR COMPONENT */

function CategoryBar({
  icon,
  name,
  amount,
  total,
}) {
  const percentage =
    total > 0
      ? (amount / total) * 100
      : 0;

  return (
    <div className="overview-item">

      <div className="overview-info">

        <span>
          {icon} {name}
        </span>

        <strong>
          ₹{amount.toFixed(2)}
        </strong>

      </div>

      <div className="progress">

        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
          }}
        ></div>

      </div>

      <small>
        {percentage.toFixed(0)}%
      </small>

    </div>
  );
}

export default ExpenseTracker;