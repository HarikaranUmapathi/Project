
import AmazonBody from "./AmazonBody";
import AmazonContainer from "./AmazonContainer";
import AmazonFooter from "./AmazonFooter";
import AmazonHeader1 from "./AmazonHeader1";
import AmazonHeader2 from "./AmazonHeader2";

export default function AmazonApp() {
  return (
    <div className="w-[120%] ml-0">
      <AmazonHeader1/>
      <AmazonHeader2/>
      <AmazonBody/>
      <AmazonContainer/>
      <AmazonFooter/>
    </div>
  )
}
