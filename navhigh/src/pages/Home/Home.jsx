import React, { useState } from "react";
import { 
  Home as HomeIcon, 
  Search, 
  Bell, 
  User, 
  Plus, 
  Menu, 
  Grid, 
  Check, 
  BadgeCheck 
} from "lucide-react";
import "./Home.css";

const ACCOUNTS = [
  {
    id: "1",
    username: "rukmini_vasanth",
    name: "Rukmini Vasanth",
    subtitle: "NavHigh Suggested",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    isVerified: true,
  },
  {
    id: "2",
    username: "myogi_adityanath",
    name: "Shri Yogi Adityanath",
    subtitle: "NavHigh Suggested",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    isVerified: true,
  },
  {
    id: "3",
    username: "asadowaisiofficial",
    name: "Asaduddin Owaisi",
    subtitle: "NavHigh Suggested",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    isVerified: true,
  },
  {
    id: "4",
    username: "neymarjr",
    name: "Neymar Jr",
    subtitle: "NavHigh Suggested",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80",
    isVerified: true,
  },
  {
    id: "5",
    username: "rriiitt_01",
    name: "Rajat patidar",
    subtitle: "NavHigh Suggested",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80",
    isVerified: true,
  },
];

function Home({ onLogout }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAccountIds, setSelectedAccountIds] = useState(["1", "2"]);

  const handleToggleSelect = (id) => {
    setSelectedAccountIds((prev) =>
      prev.includes(id) ? prev.filter((accId) => accId !== id) : [...prev, id]
    );
  };

  const filteredAccounts = ACCOUNTS.filter(
    (account) =>
      account.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFollow = () => {
    alert(`Followed ${selectedAccountIds.length} account(s)!`);
  };

  return (
    <div className="home-container">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="logo-wrapper">
            <div className="logo-badge">M</div>
          </div>

          <nav className="nav-menu">
            <a href="#" className="nav-link active">
              <HomeIcon size={24} />
              <span>Home</span>
            </a>
            <a href="#" className="nav-link">
              <Search size={24} />
              <span>Search</span>
            </a>
            <a href="#" className="nav-link">
              <Bell size={24} />
              <span>Notifications</span>
            </a>
            <a href="#" className="nav-link">
              <User size={24} />
              <span>Profile</span>
            </a>
            <a href="#" className="nav-link">
              <Plus size={24} />
              <span>Create</span>
            </a>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <a href="#" className="nav-link" onClick={onLogout}>
            <Menu size={24} />
            <span>Logout</span>
          </a>
          <a href="#" className="nav-link">
            <Grid size={24} />
            <span>Also from Meta</span>
          </a>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="main-content">
        <div className="content-wrapper">
          <div className="header-icon">⚽️</div>

          <h1 className="page-title">
            Get fresh updates here <br /> when you follow accounts
          </h1>

          {/* Search Box */}
          <div className="search-container">
            <Search className="search-icon" size={16} />
            <input
              type="text"
              placeholder="Search for a friend or creator..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Accounts List */}
          <div className="accounts-list">
            {filteredAccounts.map((account) => {
              const isSelected = selectedAccountIds.includes(account.id);

              return (
                <div
                  key={account.id}
                  onClick={() => handleToggleSelect(account.id)}
                  className="account-item"
                >
                  <div className="account-info">
                    <img
                      src={account.avatar}
                      alt={account.username}
                      className="avatar"
                    />
                    <div className="details">
                      <div className="username-row">
                        <span className="username">{account.username}</span>
                        {account.isVerified && (
                          <BadgeCheck className="verified-badge" size={16} />
                        )}
                      </div>
                      <span className="name">{account.name}</span>
                      <span className="subtitle">{account.subtitle}</span>
                    </div>
                  </div>

                  <div>
                    {isSelected ? (
                      <div className="checkbox-selected">
                        <Check className="check-icon" size={14} />
                      </div>
                    ) : (
                      <div className="checkbox-unselected" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Follow Button */}
          <button onClick={handleFollow} className="follow-button">
            Follow
          </button>
        </div>
      </main>
    </div>
  );
}

export default Home;