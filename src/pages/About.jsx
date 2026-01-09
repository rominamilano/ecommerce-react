import styled from "styled-components"

const About = () => {
  
  return (
    <InfoWrapper>
      <div className="inner-info">
        <p className="welcome">About us</p>
        <p className="description">This is a sample ecommerce project.</p>
      </div>
    </InfoWrapper>
  )
}

const InfoWrapper = styled.section`
  padding: 2.4rem;

  .inner-info {
    margin-bottom: 1.6rem;

    .welcome {
      font-size: 2.8rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
    }

    .description {
      font-size: 1.5rem;
      color: hsl(var(--dark-grayish-blue));
      line-height: 2.5rem;
      margin-bottom: 2.4rem;
    }

  }
`

export default About