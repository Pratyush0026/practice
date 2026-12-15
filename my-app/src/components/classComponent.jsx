import React from "react";

class ClassComponent extends React.Component {
  render() {
    return (
      <>
        <h1>This is a class component</h1>
        <div>My name is {this.props.name}</div>
      </>
    );
  }
}

export default ClassComponent;