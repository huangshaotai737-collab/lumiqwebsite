import {Fragment} from "react";

/** Preserve authored line breaks while letting React escape every line as text. */
export default function ContentLines({text}: {text:string}) {
  return text.split("\n").map((line, index) => (
    <Fragment key={index}>{index > 0 && <br/>}{line}</Fragment>
  ));
}
