import React, { useState, useEffect } from "react";
import "./Notification.css";
import toast from "react-hot-toast";

import useUserStore from "../../store/userStore";

import {
    getNotifications,
    markAllRead
} from "../../api/notificationApi";

const Notifications = () => {
    const userId = useUserStore(s => s.profile ? s.user?.id : null);
    const [notifications, setNotifications] = useState([]);
    const [revision, setRevision] = useState(0);
    const [activeFilter, setActiveFilter] = useState("All");
    const [search, setSearch] = useState("");

    useEffect(() => {
        let active = true;
        if (userId) {
            getNotifications(userId).then(data => {
                if (active) setNotifications(data.notifications || []);
            }).catch(() => { if (active) setNotifications([]); });
        }
        return () => { active = false; };
    }, [userId, revision]);

    const handleMarkAllRead = async () => {
        if (!userId) return;
        try {
            await markAllRead(userId);
            setRevision(value => value + 1);
        } catch {
            toast.error("Failed to mark notifications as read");
        }
    };

    const totalNotifications =
        notifications.length;

    const unreadNotifications =
        notifications.filter(
            (notification) =>
                !notification.is_read
        ).length;

    const applicationNotifications =
        notifications.length;

    const jobNotifications = 0;

    const filteredNotifications =
        notifications.filter(
            (notification) => {

                const matchesSearch =

                    notification.title
                        ?.toLowerCase()
                        .includes(
                            search.toLowerCase()
                        )

                    ||

                    notification.message
                        ?.toLowerCase()
                        .includes(
                            search.toLowerCase()
                        );

                if (!matchesSearch)
                    return false;

                if (
                    activeFilter ===
                    "Unread"
                ) {
                    return !notification.is_read;
                }

                return true;
            }
        );


    return (

        <div className="notifications-page">

            <section className="notifications-hero">

                <h1>
                    Notifications
                </h1>

                <p>
                    Stay updated with your
                    applications and job opportunities.
                </p>

            </section>

            <div className="notifications-container">

                <section className="stats-grid">

                    <div className="stat-card">
                        <h2>
                            {totalNotifications}
                        </h2>
                        <p>
                            Total Notifications
                        </p>
                    </div>

                    <div className="stat-card">
                        <h2>
                            {unreadNotifications}
                        </h2>
                        <p>
                            Unread
                        </p>
                    </div>

                    <div className="stat-card">
                        <h2>
                            {applicationNotifications}
                        </h2>
                        <p>
                            Application Updates
                        </p>
                    </div>

                    <div className="stat-card">
                        <h2>
                            {jobNotifications}
                        </h2>
                        <p>
                            Job Alerts
                        </p>
                    </div>

                </section>

                <section className="filter-section">

                    <input
                        type="text"
                        placeholder="Search Notifications..."
                        className="search-box"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                    <div className="filter-buttons">

                        {[
                            "All",
                            "Unread",
                            "Applications"
                        ].map(
                            (item) => (

                                <button
                                    key={item}
                                    className={
                                        activeFilter === item
                                            ? "filter-btn active"
                                            : "filter-btn"
                                    }
                                    onClick={() =>
                                        setActiveFilter(item)
                                    }
                                >
                                    {item}
                                </button>

                            )
                        )}

                    </div>

                    <button
                        className="mark-read-btn" disabled={!userId}
                        onClick={
                            handleMarkAllRead
                        }
                    >
                        Mark All Read
                    </button>

                </section>

                {filteredNotifications.length === 0 ? (

                    <div className="empty-state">

                        <div className="empty-icon">
                            🔔
                        </div>

                        <h2>
                            No Notifications Found
                        </h2>

                        <p>
                            Try changing your search
                            or filter.
                        </p>

                    </div>

                ) : (

                    <section className="notifications-list">

                        {filteredNotifications.map(
                            (notification) => (

                                <div
                                    key={
                                        notification.id
                                    }
                                    className={
                                        !notification.is_read
                                            ? "notification-card unread"
                                            : "notification-card"
                                    }
                                >

                                    <div className="notification-content">

                                        <h3>
                                            {
                                                notification.title
                                            }
                                        </h3>

                                        <p>
                                            {
                                                notification.message
                                            }
                                        </p>

                                        <span>
                                            {new Date(
                                                notification.created_at
                                            ).toLocaleString()}
                                        </span>

                                    </div>

                                </div>

                            )
                        )}

                    </section>

                )}

            </div>

        </div>

    );
};

export default Notifications;