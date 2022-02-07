import * as React from 'react'
import { Fragment } from 'react'

import '../styles/main.scss'

import Main from './Main'

interface Props {
}

interface State {
  

}

class App extends React.Component<Props, State> {
  constructor(props: any) {
    super(props)
    this.state = {
      
    }
  }  

  render() {   

    return (
      <Fragment >
        <div className="all">
          < Main />
        </div>
      </Fragment>
    )
  }
}
export default App