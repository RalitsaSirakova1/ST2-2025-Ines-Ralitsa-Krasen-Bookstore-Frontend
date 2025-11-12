const MissionPage = () => {
    return (
        <section className="mission-modern">
            <div className="mission-header">
                <h1>Our Mission</h1>
                <p>
                    At <strong>Booktopia</strong>, our mission is to connect readers
                    with stories that inspire, educate, and empower.
                    We believe books have the power to transform lives — one page at a time.
                </p>
            </div>

            <div className="mission-grid">
                <div className="mission-card">
                    <div className="icon">📚</div>
                    <h3>Inspiring Readers</h3>
                    <p>We aim to spark curiosity and creativity through diverse collections of books and ideas.</p>
                </div>

                <div className="mission-card">
                    <div className="icon">🤝</div>
                    <h3>Connecting People</h3>
                    <p>Stories unite us. Our platform brings together readers and authors across generations and cultures.</p>
                </div>

                <div className="mission-card">
                    <div className="icon">🌱</div>
                    <h3>Encouraging Growth</h3>
                    <p>We believe learning never stops. Every book is a step toward self-improvement and discovery.</p>
                </div>

                <div className="mission-card">
                    <div className="icon">💡</div>
                    <h3>Promoting Knowledge</h3>
                    <p>We make knowledge accessible to everyone — because the world gets smarter when we share ideas.</p>
                </div>
            </div>
        </section>
    );
};

export default MissionPage;
