import { ArrowButton } from 'components/arrow-button';
import { Button } from 'components/button';
import { Select } from '../select';
import styles from './ArticleParamsForm.module.scss';
import { SyntheticEvent, useRef, useState } from 'react';
import { Text } from '../text';
import { RadioGroup } from '../radio-group';
import { Separator } from '../separator';

import {
	ArticleStateType,
	OptionType,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from 'src/constants/articleProps';

type ArticleProps = {
	setStyleState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
};

export const ArticleParamsForm = ({ setStyleState }: ArticleProps) => {
	const asideRef = useRef<HTMLElement | null>(null);
	const toggleForm = () => {
		if (!asideRef.current?.classList.contains(styles.container_open)) {
			asideRef.current?.classList.add(styles.container_open);
		} else asideRef.current?.classList.remove(styles.container_open);
	};

	const fontOptions: OptionType[] = fontFamilyOptions;
	const [fontSelected, setFontSelected] = useState(fontOptions[0]);

	const sizeFontOptions: OptionType[] = fontSizeOptions;
	const [sizeFontSelected, setSizeFontSelected] = useState(sizeFontOptions[0]);

	const fontColorOptions: OptionType[] = fontColors;
	const [fontColorSelected, setFontColorSelected] = useState(
		fontColorOptions[0]
	);

	const backgroundColorOptions: OptionType[] = backgroundColors;
	const [backgroundColorSelected, setBackgroundColorSelected] = useState(
		backgroundColorOptions[0]
	);

	const contentWidthOptions: OptionType[] = contentWidthArr;
	const [contentWidthSelected, setContentWidthSelected] = useState(
		contentWidthOptions[0]
	);

	const submitForm = (e: SyntheticEvent) => {
		e.preventDefault();

		setStyleState((prevState) => ({
			...prevState,
			fontFamilyOption: fontSelected,
			fontSizeOption: sizeFontSelected,
			fontColor: fontColorSelected,
			backgroundColor: backgroundColorSelected,
			contentWidth: contentWidthSelected,
		}));
		console.log(sizeFontSelected);

	};

	const resetForm = () => {
		setStyleState((prevState) => ({
			...prevState,
			fontFamilyOption: fontOptions[0],
			fontSizeOption: sizeFontOptions[0],
			fontColor: fontColorOptions[0],
			backgroundColor: backgroundColorOptions[0],
			contentWidth: contentWidthOptions[0],
		}));

		setFontSelected((prevFont) => (prevFont = fontOptions[0]));
		setSizeFontSelected((prevSize) => (prevSize = sizeFontOptions[0]));
		setFontColorSelected((prevColor) => (prevColor = fontColorOptions[0]));
		setBackgroundColorSelected(
			(prevColor) => (prevColor = backgroundColorOptions[0])
		);
		setContentWidthSelected(
			(prevWidth) => (prevWidth = contentWidthOptions[0])
		);
		console.log(sizeFontSelected);
	};
	return (
		<>
			<ArrowButton onClick={toggleForm} />
			<aside ref={asideRef} className={styles.container}>
				<form className={styles.form} onSubmit={submitForm}>
					<Text size={31} weight={800}>
						ЗАДАЙТЕ ПАРАМЕТРЫ
					</Text>

					<Select
						selected={fontSelected}
						onChange={setFontSelected}
						options={fontOptions}
						title='Шрифт'
					/>

					<RadioGroup
						selected={sizeFontSelected}
						name='radio-font-size'
						onChange={setSizeFontSelected}
						options={sizeFontOptions}
						title='Размер шрифта'
					/>

					<Select
						selected={fontColorSelected}
						onChange={setFontColorSelected}
						options={fontColorOptions}
						title='Цвет шрифта'
					/>

					<Separator />

					<Select
						selected={backgroundColorSelected}
						onChange={setBackgroundColorSelected}
						options={backgroundColorOptions}
						title='Цвет фона'
					/>

					<Select
						selected={contentWidthSelected}
						onChange={setContentWidthSelected}
						options={contentWidthOptions}
						title='Ширина контента'
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' type='reset' onClick={resetForm} />
						<Button title='Применить' type='submit' />
					</div>
				</form>
			</aside>
		</>
	);
};
