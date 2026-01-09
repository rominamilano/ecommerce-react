import styled from "styled-components"
import Home from "../pages/Home"

const Main = () => {
  return (
    <MainWrapper>
      <Home />
    </MainWrapper>
  )
}

const MainWrapper = styled.main`
  max-width: 111rem;
  margin: 0 auto;
  display: flex;
  justify-content: center;
`


export default Main
