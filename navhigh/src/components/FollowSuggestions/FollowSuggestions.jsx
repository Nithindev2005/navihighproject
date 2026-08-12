import React, { useState } from "react";
import "./FollowSuggestions.css";
import {
  Home,
  Search,
  Bell,
  User,
  PlusSquare,
  Menu,
  BadgeCheck,
  Check,
  Compass,
} from "lucide-react";

// =====================================================
// USERS DATA
// =====================================================

const USERS_DATA = [
  {
    id: 1,
    username: "rukmini_vasanth",
    name: "Rukmini Vasanth",
    subtitle: "NavHigh Suggested",
    verified: true,
    selected: true,
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: 2,
    username: "ananya_official",
    name: "Ananya Sharma",
    subtitle: "NavHigh Suggested",
    verified: true,
    selected: false,
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 3,
    username: "rahul.designs",
    name: "Rahul Verma",
    subtitle: "NavHigh Suggested",
    verified: false,
    selected: true,
    avatar: "https://i.pravatar.cc/150?img=18",
  },
  {
    id: 4,
    username: "priya.codes",
    name: "Priya Reddy",
    subtitle: "NavHigh Suggested",
    verified: true,
    selected: false,
    avatar: "https://i.pravatar.cc/150?img=23",
  },
  {
    id: 5,
    username: "john.creates",
    name: "John Mathew",
    subtitle: "NavHigh Suggested",
    verified: true,
    selected: false,
    avatar: "https://i.pravatar.cc/150?img=30",
  },
];

// =====================================================
// COMPONENT
// =====================================================

function FollowSuggestionPage({ onComplete }) {
  const [users, setUsers] = useState(USERS_DATA);

  // ===================================================
  // TOGGLE USER
  // ===================================================

  const toggleUser = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              selected: !user.selected,
            }
          : user
      )
    );
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <div className="follow-page">

      {/* =============================================
          BACKGROUND
      ============================================= */}

      <div className="background-glow"></div>

      {/* =============================================
          SIDEBAR
      ============================================= */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="logo-area">
          <div className="logo-circle"></div>
          <span>NavHigh</span>
        </div>

        {/* MENU */}

        <nav className="menu">

          <div className="menu-item active">
            <Home
              size={22}
              fill="currentColor"
            />
            <span>Home</span>
          </div>

          <div className="menu-item">
            <Search size={22} />
            <span>Search</span>
          </div>

          <div className="menu-item">
            <Bell size={22} />
            <span>Notifications</span>
          </div>

          <div className="menu-item">
            <User size={22} />
            <span>Profile</span>
          </div>

          <div className="menu-item">
            <PlusSquare size={22} />
            <span>Create</span>
          </div>

          <div className="divider"></div>

          <div className="menu-item">
            <Menu size={22} />
            <span>More</span>
          </div>

          <div className="menu-item">
            <Compass size={22} />
            <span>Also from Meta</span>
          </div>

        </nav>
      </aside>

      {/* =============================================
          MAIN CONTENT
      ============================================= */}

      <main className="main-content">

        {/* ===========================================
            ILLUSTRATION
        =========================================== */}

        <div className="illustration">

          <div className="blob blob1"></div>
          <div className="blob blob2"></div>
          <div className="blob blob3"></div>
          <div className="blob blob4"></div>

        </div>

        {/* ===========================================
            TITLE
        =========================================== */}

        <h1 className="title">
          Get fresh updates here
          <br />
          when you follow accounts
        </h1>

        {/* ===========================================
            SEARCH
        =========================================== */}

        <div className="search-box">

          <Search size={22} />

          <input
            type="text"
            placeholder="Search for a friend or creator..."
          />

        </div>

        {/* ===========================================
            USERS
        =========================================== */}

        <div className="users-list">

          {users.map((user, index) => (

            <div
              key={user.id}
              className="user-card"
              style={{
                animationDelay: `${index * 0.08}s`,
              }}
            >

              {/* USER LEFT */}

              <div className="user-left">

                <img
                  src={user.avatar}
                  alt={user.username}
                  className="avatar"
                />

                <div className="user-info">

                  {/* USERNAME */}

                  <div className="username-row">

                    <h3>
                      {user.username}
                    </h3>

                    {user.verified && (
                      <BadgeCheck
                        size={18}
                        className="verified"
                      />
                    )}

                  </div>

                  {/* FULL NAME */}

                  <p className="fullname">
                    {user.name}
                  </p>

                  {/* SUBTITLE */}

                  <span className="subtitle">
                    {user.subtitle}
                  </span>

                </div>
              </div>

              {/* SELECT BUTTON */}

              <button
                type="button"
                className={`select-btn ${
                  user.selected ? "selected" : ""
                }`}
                onClick={() => toggleUser(user.id)}
                aria-label={
                  user.selected
                    ? `Unselect ${user.username}`
                    : `Select ${user.username}`
                }
              >
                {user.selected && (
                  <Check size={18} />
                )}
              </button>

            </div>

          ))}

        </div>

        {/* ===========================================
            FOLLOW BUTTON
        =========================================== */}

        <button
          type="button"
          className="follow-btn"
          onClick={onComplete}
        >
          Follow
        </button>

      </main>
    </div>
  );
}

// =====================================================
// SINGLE DEFAULT EXPORT
// =====================================================

export { FollowSuggestionPage };
export default FollowSuggestionPage;