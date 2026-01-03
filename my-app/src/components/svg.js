import SpritesNav from "./img/sprite-nav.svg";
export function IconSvg ({sprite}) {
    return (
        <div className="el__icon">
            <svg className="el__icon-pic">
                <use xlinkHref={`${SpritesNav}#${sprite}`/>
            </svg>
        </div>
    );
} 