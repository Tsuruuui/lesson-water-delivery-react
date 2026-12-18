import './ProductCard.css';

function ProductCard() {
    return (
        <div className="card container">

            <div className="item-info">
                <h2>Вода питьевая негазированная 19л</h2>
                <img src="/img/bottle.jpg" alt="bottle of water" />
                    <p>Цена за шт: <span id="water-price"></span> рублей</p>
            </div>

            <div className="buttons">
                <button id="minus" className="counter-btn">-</button>
                <span id="count" className="counter-value">0</span>
                <button id="plus" className="counter-btn">+</button>
            </div>

            <div className="gift" hidden>
                <i className='fa-solid fa-gift gift-icon'></i>
                <span>Бесплатный подъем на этаж!</span>
            </div>

            <div className="pump-choice">
                <label htmlFor="pump">Добавить помпу
                    <input type="checkbox" id="pump" />
                </label>
                <p>(Фиксированная доплата <span id="pump-price"></span> рублей ко всему заказу)</p>
            </div>

            <div>
                <p>К оплате: <strong id="total-price"></strong> рублей</p>
            </div>

        </div>
    );
}

export default ProductCard;