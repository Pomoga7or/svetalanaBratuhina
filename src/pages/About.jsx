import authorPhoto from '../assets/author.jpg';
import starsImg from '../assets/stars.png';

// Массив логотипов клиентов / партнеров в футере
import partner1 from '../assets/partners/БуксМАрт.jpg';
import partner2 from '../assets/partners/Издательский дом Мещерякова.png';
import partner3 from '../assets/partners/РМК Благотворительный фонд.jpg';
import partner4 from '../assets/partners/РМК.png';
import partner5 from '../assets/partners/Розовый жираф.jpg';
import partner6 from '../assets/partners/Сноб.png';
import partner7 from '../assets/partners/Это Кавказ.png';

const partners = [partner1, partner2, partner3, partner4, partner5, partner6, partner7];

export const About = () => {
    return (
        <div className="about-container">
            <main className="about-content">
                <div className="about-photo-wrapper">
                    <img src={authorPhoto} alt="Светлана Братухина" className="about-photo" />
                </div>

                <div className="about-text-wrapper">
                    <div className="about-text">
                        <p>
                            Светлана Братухина - автор и иллюстратор детских книг из Екатеринбурга.<br />
                            Дипломант "ОБРАЗА КНИГИ" 2025, финалист "Картины-картонки" 2024, победитель Italian Excellence. Pinocchio's New Clothes, Bologna Children's Book Fair 2026.<br />
                            Работает как с книжными издательствами, так и с журналами, интернет-порталами.
                        </p>
                        <p>
                            Из материалов предпочитает гуашь, цветные карандаши и акриловые маркеры.
                        </p>
                        <p>
                            Светлана считает, что ее работа - это самый лучший и законный способ оставаться ребенком. Поэтому рисунки иллюстратора полны небрежности, свободы и детского озорства.
                        </p>
                    </div>

                    <div className="about-stars">
                        <img src={starsImg} alt="Звездочки" />
                    </div>
                </div>
            </main>

            <footer className="about-footer">
                <h3 style={{ textAlign: 'center' , marginBottom:'8px'}}>Мои клиенты</h3>
                <div className="partners-list">
                    {partners.map((logo, index) => (
                        <img key={index} src={logo} alt={`Партнер ${index + 1}`} className="partner-logo" />
                    ))}
                </div>
            </footer>
        </div>
    );
};