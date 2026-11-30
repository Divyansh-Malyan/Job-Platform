import { useListing } from "../../components/useListing";
import Pagination from "../../components/Pagination";
import "./Notification.css";
import toast from "react-hot-toast";

import useUserStore from "../../store/userStore";

import {
    markAllRead
} from "../../api/notificationApi";

const Notifications = () => {
    const accountId = useUserStore(s => s.profile ? s.user?.id : null);
    const { query, params, search, editSearch: setSearch, change, onPage } = useListing(`/notifications/${accountId}`, accountId, "notifications");
    const filteredNotifications = query.data?.notifications ?? [];
    const stats = query.data?.stats ?? {};
    const activeFilter = params.get("filter") || "All";
    const setActiveFilter = value => change("filter", value === "All" ? "" : value);
    const { total: totalNotifications = 0, unread: unreadNotifications = 0 } = stats;
    const applicationNotifications = totalNotifications;
    const jobNotifications = 0;

    if (query.isLoading) return <p role="status">Loading…</p>;
    if (query.isError) return <p role="alert">Unable to load results. <button onClick={() => query.refetch()}>Retry</button></p>;

    const handleMarkAllRead = async () => {
        if (!accountId) return;
        try {
            await markAllRead(accountId);

        } catch {
            toast.error("Failed to mark notifications as read");
        }
    };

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
                        className="mark-read-btn" disabled={!accountId}
                        onClick={
                            handleMarkAllRead
                        }
                    >
                        Mark All Read
                    </button>

                </section>

                <Pagination pagination={query.data?.pagination} onPage={onPage} />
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