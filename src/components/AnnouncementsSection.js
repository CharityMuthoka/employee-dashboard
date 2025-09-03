import React, { useState } from 'react';
import '../styles/styles.css';
import filterIcon from '../assets/filter.png'; 
import TotalAnnouncementIcon from '../assets/announcement.png';
import weekIcon from '../assets/week.png';
import importantupdatesIcon from '../assets/important_updates.png';
import averageRateIcon from '../assets/average_rate.png';

function AnnouncementsSection() {
  const announcements = [
    {
      title: "New Employee Onboarding",
      details: "We're excited to welcome five new team members in January! Please greet them warmly during their first week...",
      date: "2025-08-29",
      type: "Medium",
      category: "General",
      author: "HR Department",
      reads: 142,
      totalReads: 196
    },
    {
      title: "General Tech Meeting",
      details: "We're excited to welcome five new team members in January! Please greet them warmly during their first week...",
      date: "2025-08-29",
      type: "Medium",
      category: "General",
      author: "Victor Emefo",
      reads: 142,
      totalReads: 156
    },
    {
      title: "General Tech Meeting",
      details: "We're excited to welcome five new team members in January! Please greet them warmly during their first week...",
      date: "2025-08-29",
      type: "Medium",
      category: "General",
      author: "Victor Emefo",
      reads: 142,
      totalReads: 156
    },
    {
      title: "Security System Maintenance",
      details: "We're excited to welcome five new team members in January! Please greet them warmly during their first week...",
      date: "2025-08-29",
      type: "Medium",
      category: "General",
      author: "Facilities Team",
      reads: 120,
      totalReads: 160
    }
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('');
  const [isActive, setIsActiveTab] = useState('');
  const [activeIndex, setActiveIndex] = useState(null);


  return (
    <div className="announcements-container">
      {/* Header with stats */}
      <div className="header">
        <h2>Company Announcements</h2>
        <p>Stay updated with company news and announcements</p>
        <div className="stats">
        <div
      className={`stat-item ${isActive === 'total' ? 'active' : ''}`}
      onClick={() => setIsActiveTab('total')}
    >  
           <img src={TotalAnnouncementIcon} alt="icon" className="stat-icon" />
            <p>Total Announcements:</p>
            <p>24</p>
            <p>This Month</p>
          </div>
          <div
  className={`stat-item ${isActive === 'week' ? 'active' : ''}`}
  onClick={() => setIsActiveTab('week')}
>
  <img src={weekIcon} alt="week icon" className="stat-icon" />
  <p>This Week:</p>
  <p>6</p>
  <p>New Announcements</p>
</div>

<div className={`stat-item  ${isActive === 'currentlyOnline' ? 'active':''}`}
          onClick={() => setIsActiveTab('currentlyOnline')}
          >
            <img src={importantupdatesIcon} alt="updates icon" className="stat-icon" />
            <p>Important Updates:</p>
            <p>3</p>
            <p>This Week</p>
          </div>

          <div className={`stat-item  ${isActive === 'average' ? 'active' : ''}`}
          onClick={() => setIsActiveTab('average')}
          >
            <img src={averageRateIcon} alt="average rate" className="stat-icon" />
            <p>Avg. Read Rate:</p>
            <p>87%</p>
            <p>This Week</p>
          </div>
</div>
        
      </div>

      {/* Search Bar with Filter Section */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search announcements"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="filter-dropdown-container">
          {/*  filter dropdown with icon */}
          <img src={filterIcon} alt="Filter Icon" className="filter-icon" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-dropdown"
          >
            <option value="">Filter</option>
            <option>All</option>
            <option>Medium</option>
            <option>General</option>
          </select>
        </div>
      </div>
      <div className="announcement-cards">
  {announcements.map((item, index) => {
    const readPercentage = Math.round((item.reads / item.totalReads) * 100);
    return (
      <div key={index} className="announcement-card">
        
 {/* Title + Badges */}
 <div className="announcement-header">
  <div className="title-with-badges">
    <h3>{item.title}</h3>
    <div className="badges-and-edit">
      <div className="badges">
        <span className="announcement-badge medium">{item.type}</span>
        <span className="announcement-badge general">{item.category}</span>
        <button className="read-more-btn">Read More</button>

      </div>
      
    </div>
  </div>
</div>




        {/* Details */}
        <p className="details">{item.details}</p>

        {/*  Announcement Footer*/}
        <div className="announcement-footer">
  <div className="footer-left">
    <span className="author">
      By: {item.author}
    </span>
    <span className="published-date">
      &nbsp;&nbsp;Published: {item.date}
    </span>
    <span className="read-stats">
      &nbsp;&nbsp;{item.reads}/{item.totalReads} read ({readPercentage}%)
    </span>
  </div>
</div>

      </div>
    );
  })}
</div>

    </div>
  );
}

export default AnnouncementsSection;


















