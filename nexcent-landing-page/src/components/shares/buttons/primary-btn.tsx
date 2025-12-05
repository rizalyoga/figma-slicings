export interface PropsBtn {
  name: string;
  actionFn?: () => void;
  styles?: string;
}

const PrimaryBtn = (props: PropsBtn) => {
  return (
    <button
      title={props.name}
      aria-label={props.name + "button"}
      name={props.name}
      className={`bg-primary rounded-md px-5 py-2.5 cursor-pointer transition duration-300 ${props.styles} hover:bg-success`}
    >
      {props.name}
    </button>
  );
};

export default PrimaryBtn;
