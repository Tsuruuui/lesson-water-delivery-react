import './ProductCard.css';
import { useState } from "react";

function ProductCard() {
    const waterPrice: number = 400;
    const pumpPrice: number = 300;

    const [cnt, setCnt] = useState(1);
    const [needAPump, setNeedAPump] = useState(false);

    const isDisabledOne: boolean = cnt <= 1;
    const isDisabledTen: boolean = cnt >= 10;

    const incNumberPlusOne = () => {
        setCnt(() => cnt + 1);
    }
    const incNumberMinusOne = () => {
        setCnt(() => cnt > 1 ? cnt - 1 : 0);
    }

    const subTotal: number = waterPrice * cnt;
    const finalPrice: number = needAPump ? subTotal + pumpPrice : subTotal;

    const isGiftVisible: boolean = cnt >= 5;
    return (
        <div className="card container">

            <div className="item-info">
                <h2>Вода питьевая негазированная 19л</h2>
                <img src={`${import.meta.env.BASE_URL}img/bottle.jpg`} alt="bottle of water" />
                    <p>Цена за шт: <span id="water-price">{waterPrice}</span> рублей</p>
            </div>

            <div className="buttons">
                <button disabled={isDisabledOne} onClick={incNumberMinusOne} id="minus" className="counter-btn">-</button>
                <span id="count" className="counter-value">{cnt}</span>
                <button disabled={isDisabledTen} onClick={incNumberPlusOne} id="plus" className="counter-btn">+</button>
            </div>

            <div className="gift" hidden={!isGiftVisible}>
                <i className='fa-solid fa-gift gift-icon'></i>
                <span>Бесплатный подъем на этаж!</span>
            </div>

            <div className="pump-choice">
                <label htmlFor="pump">Добавить помпу
                    <input checked={needAPump} onChange={(e) => setNeedAPump(e.target.checked)} type="checkbox" id="pump" />
                </label>
                <p>(Фиксированная доплата <span id="pump-price">{pumpPrice}</span> рублей ко всему заказу)</p>
            </div>

            <div>
                <p>К оплате: <strong id="total-price">{finalPrice}</strong> рублей</p>
            </div>

        </div>
    );
}

export default ProductCard;