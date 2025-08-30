import styles from './Header.module.css';
import Search  from '../../assets/Header/search.png';
import Notification from '../../assets/Header/notifications.png';
import Calendar from '../../assets/Header/calendar.png';

function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.headerTitle}>
                <p className={`${styles.title} ${styles.titleAccent}`}>
                    Dash
                    <span className={styles.title}>
                        board
                    </span>
                </p>
            </div>

            <div className={styles.searchMenu}>
                <form>
                    <input className={styles.searchInput} type="text" placeholder="Search your task here..." />
                    <button className={styles.searchButton}><img src={Search} alt="Search Button"/></button>
                </form>
            </div>

            <div className={styles.buttonsMenu}>
                <button><img src={Notification} alt="Notification Button"/></button>
                <button><img src={Calendar} alt="Calendar Button"/></button>
            </div>

            <div className={styles.dateMenu}>
                <p className={styles.weekDay}>Tuesday</p>
                <p className={styles.dateTime}>20/06/2023</p>
            </div>

        </header>
    )
}

export default Header;