import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/styles.css';
import videoImage from '../assets/video_image.png';
import clockIcon from '../assets/clock_3.png';
import  checkIcon  from '../assets/check_icon.png';
import previousIcon from '../assets/previous.png';
import nextIcon from '../assets/next_icon.png';
import commentImage from '../assets/comment.png';
import jackjacksonImage from '../assets/jack_jackson.png';
import johnjoshuaImage from '../assets/john_joshua.png';
import aishaImage from '../assets/aisha.png';
import markusImage from '../assets/markus.png';
import replyIcon from '../assets/reply.png';


const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const handlePreviousModule = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex((prev) => prev - 1);
    }
  };
  
  const handleNextModule = () => {
    if (currentModuleIndex < course.modules.length - 1) {
      setCurrentModuleIndex((prev) => prev + 1);
    }
  };
  
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);


  const course = {
    title: 'Developing Leadership Skills',
    videoTitle: 'Leadership Skills Overview',
    videoDuration: '1:50:00',
    modules: [
        { title: 'Leadership Introduction 1', duration: '45 minutes' },
        { title: 'Leadership Introduction 2', duration: '45 minutes' },
        { title: 'Leadership Introduction 3', duration: '45 minutes' },
        { title: 'Leadership Introduction 4', duration: '45 minutes' },
      ],
      
    objectives: [
      'Understand advanced React concepts and patterns',
      'Implement custom hooks for code reusability',
      'Optimize React applications for performance',
      'Write effective tests for components',
    ],
    description:
      'This course covers advanced development techniques that will take your skills to the next level. You will learn performance optimization, custom hooks, testing, and best practices for building scalable apps.',
    prerequisites: ['• Basic understanding of React fundamentals', '• JavaScript ES6+ knowledge', ' • Exoerience Wiin react nooks!'],
  };

  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'Jack Johnson',
      avatar: jackjacksonImage,
      text: 'Great explanation of leadership overview! The examples really helped me understand the concept better.',
      timestamp: '2 hours ago',
      replies: [],
    },
    {
      id: 2,
      author: 'John Joshua',
      avatar: johnjoshuaImage,
      text: 'Great explanation of leadership overview! The examples really helped me understand the concept better.',
      timestamp: '2 hours ago',
      replies: [
        {
          id: 201,
          author: 'Aisha Patel',
          avatar: aishaImage,
          text: 'I agree! The useState and useEffect combinations were eye-opening.',
          timestamp: '1 hour ago',
        },
        {
          id: 202,
          author: 'Markus Reyes',
          avatar: markusImage,
          text: 'Thanks Alice! Have you tried implementing the custom hooks in your projects yet?',
          timestamp: '30 min ago',
        },
      ],
    },
  ]);
  
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  
  const handlePostComment = () => {
    if (!newComment.trim()) return;
    const newEntry = {
      id: Date.now(),
      author: 'You',
      avatar: 'https://i.pravatar.cc/40?img=10',
      text: newComment,
      timestamp: 'Just now',
      replies: [],
    };
    setComments([newEntry, ...comments]);
    setNewComment('');
  };
  
  const toggleReply = (id) => {
    setReplyingTo(replyingTo === id ? null : id);
  };
  
  const handleReply = (commentId) => {
    if (!replyText.trim()) return;
  
    const updated = comments.map((comment) => {
      if (comment.id === commentId) {
        return {
          ...comment,
          replies: [
            ...comment.replies,
            {
              id: Date.now(),
              author: 'You',
              avatar: 'https://i.pravatar.cc/40?img=10',
              text: replyText,
              timestamp: 'Just now',
            },
          ],
        };
      }
      return comment;
    });
  
    setComments(updated);
    setReplyText('');
    setReplyingTo(null);
  };
  

  const [activeTab, setActiveTab] = useState('overview');

  return (
<div className="course-detail-container">
  <div className="course-detail-header">

    {/* LEFT SIDE */}
    <div className="course-detail-header-left">
      <div className="course-detail-header-top-left">
        <button className="course-detail-back-button" onClick={() => navigate(-1)}>
          ← Return to courses
        </button>
        <div className="course-detail-center-block">
          <h2 className="course-detail-title">{course.title}</h2>
          <p className="module-info">
  Module {currentModuleIndex + 1} of {course.modules.length}: {course.modules[currentModuleIndex].title}
</p>
        </div>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="course-detail-header-right">
      <div className="course-progress-wrapper">
        <p className="progress-percent">Course progress: 35% Complete</p>
        <div className="course-progress-bar">
          <div className="course-progress-fill" style={{ width: '35%' }}></div>
        </div>
      </div>
    </div>
    
  </div>



      <div className="course-detail-grid">
        {/* Sidebar */}
        <aside className="course-detail-sidebar">
          <h4>Course Modules</h4>
          

          <ul className="course-detail-modules-list">
  {course.modules.map((module, index) => (
    <li
  key={index}
  className={`course-detail-module-item ${
    currentModuleIndex === index ? 'active-module' : ''
  }`}
>
      <span className="step-number">{index + 1}</span>
      <div className="module-text">
        <span className="module-title">{module.title}</span>
        <div className="module-duration">
          <img src={clockIcon} alt="Clock" className="clock-icon" />
          <span>{module.duration}</span>
        </div>
      </div>
    </li>
  
    ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="course-detail-main">
          {/* Video Placeholder */}
          <div className="course-detail-video-player">
<div className="video-player"> 
    <img src={videoImage} alt="video image" className="video_image"   /> 
    <h3 className="video-title">{course.modules[currentModuleIndex].title}</h3>
    <p className="video-subtitle"> Training video materials</p>
         <p>Total Duration: {course.videoDuration}</p>
          </div>
          </div>

          {/* Tabs */}

          <div className="module-navigation">
  <button onClick={handlePreviousModule} className="nav-button">
    <img src={previousIcon} alt="Previous" className="nav-icon" />
    Previous Module
  </button>   
  <span className="module-progress">
  {currentModuleIndex + 1}/{course.modules.length} Modules
</span>
  <button onClick={handleNextModule} className="nav-button">
    Next Module
    <img src={nextIcon} alt="Next" className="nav-icon" />
  </button>
       </div>
          <div className="course-detail-tab-button">
            <button
              className={activeTab === 'overview' ? 'active' : ''}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>

 

            <button
              className={activeTab === 'resources' ? 'active' : ''}
              onClick={() => setActiveTab('resources')}
            >
              Resources
            </button>
            <button
              className={activeTab === 'notes' ? 'active' : ''}
              onClick={() => setActiveTab('notes')}
            >
              Notes
            </button>
            <button
              className={activeTab === 'discussion' ? 'active' : ''}
              onClick={() => setActiveTab('discussion')}
            >
              Discussion
            </button>
          </div>

          {/* Tab Content */}
          <div className="course-detail-tab-content">
            {activeTab === 'overview' && (
              <>
               <section>
  <h4>Learning Objectives</h4>
  <ul className="custom-bullet-list">
    {course.objectives.map((obj, index) => (
      <li key={index}>
        <img src={checkIcon} alt="bullet" className="bullet-icon" />
        <span>{obj}</span>
      </li>
    ))}
  </ul>
</section>


                    <section className="course-description">
                  <h4  style={{color:'black'}}>Course Description</h4>
                  <p>{course.description}</p>
                </section>

                <section>
  <h4>Prerequisites</h4>
  <ul>
    {course.prerequisites.map((pre, index) => (
      <li key={index}>{pre}</li>  
    ))}
  </ul>
</section>

              </>
            )}


            {activeTab === 'resources' && (
  <div className="resources-tab">
    <h3 className="section-title">Course Resources</h3>
    <div className="resource-cards-container">
      {[
        {
          title: "Leadership Documentation",
          size: "PDF | 2.5 MB",
          link: "#", 
        },
        {
          title: "Leadership Documentation",
          size: "PDF | 2.5 MB",
          link: "#",
        },
        {
          title: "Leadership Documentation",
          size: "PDF | 2.5 MB",
          link: "#",
        },
      ].map((resource, index) => (
        <div key={index} className="resource-card">
          <div className="resource-info">
            <h4>{resource.title}</h4>
            <p>{resource.size}</p>
          </div>
          <a href={resource.link} download className="download-btn">
            Download
          </a>
        </div>
      ))}
    </div>
  </div>
)}




{activeTab === 'notes' && (
  <div className="notes-tab">
    <div className="notes-header">
      <h3 className="section-title">My Notes</h3>
      <button className="save-notes-btn">Save Notes</button>
    </div>
    <textarea
      className="notes-textarea"
      placeholder="Take note about this module..."
      rows="6"
    ></textarea>
  </div>
)}
            {activeTab === 'discussion' && (
              <div className="discussion-section">
                <h3>Discussion & Q&A</h3>

                <div className="comment-box">
                  <input
                  type="text" placeholder="Ask a question or share your thoughts" className="comment-input"
                  value={newComment} onChange={(e) =>setNewComment(e.target.value)}
                  />
                  <button className="post-comment-btn" onClick={handlePostComment}>
                    <img src={commentImage} alt="post-comment" className="post-comment" />
                    Post Comment
                  </button>
                </div>
                <div className="comments-list">
                  {comments.map((comment) =>(
<div key={comment.id} className="comment-card">
<div className="comment-header">
            <img src={comment.avatar} className="avatar" alt="avatar" />
            <div>
              <strong>{comment.author}</strong> · <span className="timestamp">{comment.timestamp}</span>
            </div>
          </div>
          <p>{comment.text}</p>

          {/* Reply toggle */}
          <button className="reply-count-btn" onClick={() => toggleReply(comment.id)}>
             <img src={replyIcon} /> Reply ({comment.replies.length})
          </button>

          {/* Reply input */}
          {replyingTo === comment.id && (
            <div className="reply-box">
              <input
                type="text"
                placeholder="Write a reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
              <button onClick={() => handleReply(comment.id)}>Reply</button>
            </div>
          )}

          {/* Replies */}
          {comment.replies.length > 0 && (
            <div className="replies">
              {comment.replies.map((reply) => (
                <div key={reply.id} className="comment-card reply">
                  <div className="comment-header">
                    <img src={reply.avatar} className="avatar" alt="avatar" />
                    <div>
                      <strong>{reply.author}</strong> · <span className="timestamp">{reply.timestamp}</span>
                    </div>
                  </div>
                  <p>{reply.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
)}
            
          </div>
        </main>
      </div>
    </div>
  );
};

export default CourseDetail;
