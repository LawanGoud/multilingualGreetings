import {useState} from 'react'

import {
  AppContainer,
  Heading,
  ButtonList,
  ButtonItem,
  LanguageButton,
  GreetingImage,
} from './styledComponents'

const LanguageGreetings = ({languageGreetingsList}) => {
  const [activeLanguageIndex, setActiveLanguageIndex] = useState(0)

  const activeLanguage = languageGreetingsList[activeLanguageIndex]

  const onClickLanguage = index => {
    setActiveLanguageIndex(index)
  }

  return (
    <AppContainer>
      <Heading>Multilingual Greetings</Heading>

      <ButtonList>
        {languageGreetingsList.map((language, index) => (
          <ButtonItem key={language.id}>
            <LanguageButton
              type="button"
              isActive={index === activeLanguageIndex}
              onClick={() => onClickLanguage(index)}
            >
              {language.buttonText}
            </LanguageButton>
          </ButtonItem>
        ))}
      </ButtonList>

      <GreetingImage
        src={activeLanguage.imageUrl}
        alt={activeLanguage.imageAltText}
      />
    </AppContainer>
  )
}

export default LanguageGreetings
