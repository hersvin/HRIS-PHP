import { DatePicker, Space } from "antd";
const onChange = (date, dateString) => {
  console.log(date, dateString);
};
const NormalPicker = () => (
  <Space direction="vertical">
    <DatePicker onChange={onChange} />
  </Space>
);

const WeekPicker = () => (
  <Space direction="vertical">
    <DatePicker
      onChange={onChange}
      picker="week"
    />
  </Space>
);
const MonthPicker = () => (
  <Space direction="vertical">
    <DatePicker
      onChange={onChange}
      picker="month"
    />
  </Space>
);
const QuarterPicker = () => (
  <Space direction="vertical">
    <DatePicker
      onChange={onChange}
      picker="quarter"
    />
  </Space>
);
const YearPicker = () => (
  <Space direction="vertical">
    <DatePicker
      onChange={onChange}
      picker="year"
    />
  </Space>
);
export { NormalPicker, WeekPicker, MonthPicker, QuarterPicker, YearPicker };
