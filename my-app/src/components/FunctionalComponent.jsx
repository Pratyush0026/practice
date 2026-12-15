const FunctionalComponent = (props) => {
  console.log(props);

  return <h2>My name is {props.name}</h2>;
};

export default FunctionalComponent;