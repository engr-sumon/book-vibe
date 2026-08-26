import { useLoaderData } from "react-router";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const ReadPages = () => {

    const bookdata=useLoaderData()
    const storeData = localStorage.getItem("readList");
    const listedBook = storeData ? JSON.parse(storeData) : [];

    const singleData=bookdata.filter((book)=>listedBook.includes(book.bookId))
    const newData = singleData.map((book) => ({
  name: book.bookName,
  pages: book.totalPages,
}));

  const colors = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#FF0000",
    "#FF69B4",
    "#000000",
  ];

  const data = [
    {
      name: "The Great Gatsby",
      pages: 192,
    },
    {
      name: "To Kill a Mockingbird",
      pages: 281,
    },
    {
      name: "1984",
      pages: 328,
    },
    {
      name: "The Alchemist",
      pages: 177,
    },
    {
      name: "Pride and Prejudice",
      pages: 279,
    },
    
  ];

  const getPath = (x, y, width, height) => {
    return `
      M${x},${y + height}
      C${x + width / 3},${y + height}
      ${x + width / 2},${y + height / 3}
      ${x + width / 2},${y}
      C${x + width / 2},${y + height / 3}
      ${x + (2 * width) / 3},${y + height}
      ${x + width},${y + height}
      Z
    `;
  };

  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;

    return (
      <path
        d={getPath(x, y, width, height)}
        stroke="none"
        fill={fill}
      />
    );
  };

  return (
    <div className="w-full h-[500px] my-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={newData}
        margin={{top: 50}}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />
          <YAxis />

          <Tooltip />

          <Bar
            dataKey="pages"
            shape={<TriangleBar />}
            label={{ position: "top" }}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={colors[index % colors.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReadPages;