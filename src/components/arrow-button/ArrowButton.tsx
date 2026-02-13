import { useRef } from 'react';
import arrow from 'src/images/arrow.svg';
import styles from './ArrowButton.module.scss';

/** Функция для обработки открытия/закрытия формы */
export type OnClick = () => void;

type ButtonProps = {
	onClick: OnClick;
};

export const ArrowButton = ({ onClick }: ButtonProps) => {
	const buttonRef = useRef<HTMLDivElement | null>(null);
	const imageRef = useRef<HTMLImageElement | null>(null);
	const toggleForm = () => {
		onClick();

		if (!buttonRef.current?.classList.contains(styles.container_open)) {
			buttonRef.current?.classList.add(styles.container_open);
			imageRef.current?.classList.add(styles.arrow_open);
		} else {
			buttonRef.current?.classList.remove(styles.container_open);
			imageRef.current?.classList.remove(styles.arrow_open);
		}
	};

	return (
		/* Не забываем указаывать role и aria-label атрибуты для интерактивных элементов */
		<div
			role='button'
			aria-label='Открыть/Закрыть форму параметров статьи'
			tabIndex={0}
			onClick={toggleForm}
			ref={buttonRef}
			className={styles.container}>
			<img
				ref={imageRef}
				src={arrow}
				alt='иконка стрелочки'
				className={styles.arrow}
			/>
		</div>
	);
};
