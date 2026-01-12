import './advertising.css'
import img from '../assets/ranok.jpg'

const Advert = () => {
    return (
        <section className="banner">
        <div className="banner-content">
            <h1>
            Свята минули — казка
            <br />
            лишилась
            </h1>
            <p>
            Зимове натхнення, яке хочеться залишити —
            новорічно-різдвяні видання зі святковими знижками
            </p>
            <button className="btn">Детальніше</button>
        </div>
        <div className="banner-images">
            <img src={img} alt="" />
        </div>
        </section>
    )
}

export default Advert