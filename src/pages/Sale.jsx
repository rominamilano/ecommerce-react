import Product from "../layout/Product"
import styled from "styled-components"

const Sale = () => {
  return (
    <MainWrapper>
      <Product />
    </MainWrapper>
  )
}

const MainWrapper = styled.main`
  max-width: 111rem;
  margin: 0 auto;
  display: flex;
  justify-content: center;
`

export default Sale
