import { useTranslation } from "react-i18next";

function App() {
    const { t, i18n } = useTranslation();

    return (
        <>
            <h1>{t('welcome')}</h1>
            <p>{t('learn')}</p>
            <button onClick={() => i18n.changeLanguage('en')}>EN</button>
            <button onClick={() => i18n.changeLanguage('fr')}>FR</button>
        </>
    );
}

export default App;