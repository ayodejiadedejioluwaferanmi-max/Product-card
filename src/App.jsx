import { Card, Button } from 'react-bootstrap'
import Name from './components/Name'
import Price from './components/Price'
import Description from './components/Description'
import Image from './components/Image'

function App() {
  return (
    <main className="stage">
      <Card className="product-card">
        <div className="image-wrap">
          <Image />
          <Price />
        </div>

        <Card.Body className="product-body">
          <Name />
          <Description />
          <Button className="buy-btn">Add to cart</Button>
        </Card.Body>
      </Card>
    </main>
  )
}

export default App
