// Data structure for the slides
const slidesData = [
    {
        title: "Introduction to Pandas Transformation",
        content: `
            <p class="text-lg mb-4">Welcome to the guide on <strong>Data Manipulation and Transformation</strong> using Python's <code class="bg-slate-200 px-1 rounded text-blue-700">pandas</code> library.</p>
            <p class="mb-4">Data rarely comes in the exact format you need for analysis or machine learning. Transforming data is a critical skill for any data scientist or analyst.</p>
            <div class="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
                <h3 class="font-bold text-blue-800 mb-2">What we will cover:</h3>
                <ul class="list-disc list-inside text-blue-900 space-y-1">
                    <li>Modifying Structure (Adding/Dropping/Renaming Columns)</li>
                    <li>Applying Functions (.apply, .map, lambda)</li>
                    <li>Grouping and Aggregation (.groupby, .agg, .transform)</li>
                    <li>Combining DataFrames (Concat, Merge)</li>
                    <li>Reshaping Data (Pivot Tables, Melt)</li>
                </ul>
            </div>
            <p class="text-sm text-slate-500 italic">Click "Next" to begin exploring these techniques.</p>
        `
    },
    {
        title: "1. Adding New Columns",
        content: `
            <p class="mb-4">You can add new columns to an existing DataFrame using direct assignment, the <code>.insert()</code> method, or the <code>.assign()</code> method.</p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 class="font-semibold mb-2">Direct Assignment</h4>
                    <p class="text-sm mb-2 text-slate-600">The most common way. Adds a column to the end.</p>
                    <pre><code><span class="code-comment"># Create a new column 'C' with a single value</span>
df[<span class="code-string">'C'</span>] = <span class="code-keyword">10</span>

<span class="code-comment"># Create 'C' based on other columns</span>
df[<span class="code-string">'Total'</span>] = df[<span class="code-string">'A'</span>] + df[<span class="code-string">'B'</span>]</code></pre>
                </div>
                <div>
                    <h4 class="font-semibold mb-2">Using .assign()</h4>
                    <p class="text-sm mb-2 text-slate-600">Returns a <em>new</em> DataFrame with the added column (great for method chaining).</p>
                    <pre><code><span class="code-comment"># Returns new df, original df unchanged</span>
new_df = df.assign(
Double_A = <span class="code-keyword">lambda</span> x: x.A * <span class="code-keyword">2</span>,
C = [<span class="code-keyword">1</span>, <span class="code-keyword">2</span>, <span class="code-keyword">3</span>]
)</code></pre>
                </div>
            </div>
        `
    },
    {
        title: "2. Renaming Columns: .rename()",
        content: `
            <p class="mb-4">Use the <code>.rename()</code> method to change column names (or row index labels). It accepts a dictionary mapping old names to new names.</p>

            <div class="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-6">
                <pre><code><span class="code-keyword">import</span> pandas <span class="code-keyword">as</span> pd

df = pd.DataFrame({<span class="code-string">'Name'</span>: [<span class="code-string">'Alice'</span>, <span class="code-string">'Bob'</span>], <span class="code-string">'Age_Yrs'</span>: [<span class="code-keyword">25</span>, <span class="code-keyword">30</span>]})

<span class="code-comment"># Rename specific columns using a dictionary mapping</span>
<span class="code-comment"># Note: By default, it returns a new DataFrame</span>
df_renamed = df.rename(columns={
<span class="code-string">'Name'</span>: <span class="code-string">'First_Name'</span>,
<span class="code-string">'Age_Yrs'</span>: <span class="code-string">'Age'</span>
})

<span class="code-comment"># To modify the existing DataFrame, use inplace=True</span>
<span class="code-comment"># df.rename(columns={'Name': 'First_Name'}, inplace=True)</span>
                </code></pre>
            </div>
            <p class="text-sm bg-yellow-50 text-yellow-800 p-3 rounded border border-yellow-200"><strong>Tip:</strong> You can also use functions! e.g., <code>df.rename(columns=str.lower)</code> converts all column names to lowercase.</p>
        `
    },
    {
        title: "3. Dropping Rows or Columns: .drop()",
        content: `
            <p class="mb-4">The <code>.drop()</code> method removes specified labels from rows or columns.</p>

            <h4 class="font-semibold mb-2">Dropping Columns</h4>
            <p class="text-sm mb-2 text-slate-600">Specify <code>axis=1</code> or use the <code>columns</code> parameter.</p>
            <pre class="mb-4"><code><span class="code-comment"># Drop column 'B' (axis=1 means columns)</span>
df_dropped = df.drop(<span class="code-string">'B'</span>, axis=<span class="code-keyword">1</span>)

<span class="code-comment"># Preferred modern syntax using the columns argument</span>
df_dropped = df.drop(columns=[<span class="code-string">'B'</span>, <span class="code-string">'C'</span>])</code></pre>

            <h4 class="font-semibold mb-2">Dropping Rows</h4>
            <p class="text-sm mb-2 text-slate-600">Specify <code>axis=0</code> (default) or use the <code>index</code> parameter with the row labels to drop.</p>
            <pre><code><span class="code-comment"># Drop rows with index labels 0 and 2</span>
df_dropped = df.drop([<span class="code-keyword">0</span>, <span class="code-keyword">2</span>], axis=<span class="code-keyword">0</span>)

<span class="code-comment"># Using index argument</span>
df_dropped = df.drop(index=[<span class="code-keyword">0</span>, <span class="code-keyword">2</span>])</code></pre>
        `
    },
    {
        title: "4. Applying Functions: .apply()",
        content: `
            <p class="mb-4"><code>.apply()</code> is used to apply a function along an axis of the DataFrame (rows or columns) or on values of a Series.</p>

            <div class="grid grid-cols-1 gap-4 mb-4">
                <div class="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                    <h4 class="font-semibold text-blue-700 mb-2">1. Applying to a Series (Single Column)</h4>
                    <pre><code><span class="code-keyword">def</span> <span class="code-function">categorize_age</span>(age):
<span class="code-keyword">if</span> age < 18: <span class="code-keyword">return</span> <span class="code-string">'Child'</span>
<span class="code-keyword">else</span>: <span class="code-keyword">return</span> <span class="code-string">'Adult'</span>

<span class="code-comment"># Apply function to every element in the 'Age' column</span>
df[<span class="code-string">'Category'</span>] = df[<span class="code-string">'Age'</span>].apply(categorize_age)</code></pre>
                </div>

                <div class="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                    <h4 class="font-semibold text-blue-700 mb-2">2. Applying to a DataFrame (Row-wise)</h4>
                    <p class="text-sm text-slate-600 mb-2">Use <code>axis=1</code> to pass entire rows to your function.</p>
                    <pre><code><span class="code-keyword">def</span> <span class="code-function">calc_total_score</span>(row):
<span class="code-keyword">return</span> row[<span class="code-string">'Math'</span>] + row[<span class="code-string">'Science'</span>]

<span class="code-comment"># Apply function across rows (axis=1)</span>
df[<span class="code-string">'Total'</span>] = df.apply(calc_total_score, axis=<span class="code-keyword">1</span>)</code></pre>
                </div>
            </div>
        `
    },
    {
        title: "5. Substitutions with .map()",
        content: `
            <p class="mb-4"><code>.map()</code> operates only on a <strong>Series</strong> (a single column). It is primarily used for substituting each value in a Series with another value based on a dictionary, a function, or another Series.</p>

            <div class="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-6 text-sm text-indigo-900">
                <strong>Rule of thumb:</strong> Use <code>.map()</code> for mapping values via a dictionary, use <code>.apply()</code> for applying complex logic/functions.
            </div>

            <pre><code>df = pd.DataFrame({<span class="code-string">'GenderCode'</span>: [<span class="code-string">'M'</span>, <span class="code-string">'F'</span>, <span class="code-string">'F'</span>, <span class="code-string">'M'</span>]})

<span class="code-comment"># Dictionary defining the mapping</span>
mapping_dict = {<span class="code-string">'M'</span>: <span class="code-string">'Male'</span>, <span class="code-string">'F'</span>: <span class="code-string">'Female'</span>}

<span class="code-comment"># Substitute values in the Series</span>
df[<span class="code-string">'GenderFull'</span>] = df[<span class="code-string">'GenderCode'</span>].map(mapping_dict)

<span class="code-comment"># Resulting Column:</span>
<span class="code-comment"># 0      Male</span>
<span class="code-comment"># 1    Female</span>
<span class="code-comment"># 2    Female</span>
<span class="code-comment"># 3      Male</span>
            </code></pre>
        `
    },
    {
        title: "6. Quick Operations with Lambda Functions",
        content: `
            <p class="mb-4">Lambda functions are small, anonymous, single-line functions in Python. They are incredibly useful when paired with <code>.apply()</code> or <code>.assign()</code> for quick, on-the-fly calculations without formally defining a function with <code>def</code>.</p>

            <h4 class="font-semibold mb-2 mt-6 text-slate-800">Syntax:</h4>
            <pre class="mb-6 bg-slate-800 text-slate-100"><code><span class="text-pink-400">lambda</span> arguments: expression</code></pre>

            <h4 class="font-semibold mb-2 text-slate-800">Examples with Pandas:</h4>
            <pre><code><span class="code-comment"># Example 1: Convert prices to strings with a dollar sign on a Series</span>
df[<span class="code-string">'Price_Str'</span>] = df[<span class="code-string">'Price'</span>].apply(<span class="code-keyword">lambda</span> x: f<span class="code-string">"\${x:.2f}"</span>)

<span class="code-comment"># Example 2: Row-wise calculation on a DataFrame (axis=1)</span>
<span class="code-comment"># 'row' represents a single row passed to the lambda</span>
df[<span class="code-string">'Profit'</span>] = df.apply(<span class="code-keyword">lambda</span> row: row[<span class="code-string">'Revenue'</span>] - row[<span class="code-string">'Cost'</span>], axis=<span class="code-keyword">1</span>)

<span class="code-comment"># Example 3: Using with .assign()</span>
df = df.assign(Tax = <span class="code-keyword">lambda</span> x: x[<span class="code-string">'Price'</span>] * <span class="code-keyword">0.2</span>)</code></pre>
        `
    },
    {
        title: "7. The .groupby() Object (The 'Split')",
        content: `
            <p class="mb-4">The 'Split-Apply-Combine' paradigm is fundamental to data analysis. <code>.groupby()</code> handles the <strong>"Split"</strong> phase by breaking the dataset into groups based on specified criteria.</p>

            <div class="flex items-center justify-center p-4 bg-white rounded-lg border border-slate-200 mb-6 shadow-sm">
                <div class="text-center">
                    <div class="font-mono text-sm bg-slate-100 p-2 rounded mb-2 border border-slate-300">df.groupby('Category')</div>
                    <div class="text-sm text-slate-500">Creates a GroupBy object (not a visible table yet!)</div>
                </div>
            </div>

            <pre><code><span class="code-comment"># Grouping by a single column</span>
grouped = df.groupby(<span class="code-string">'Department'</span>)

<span class="code-comment"># Grouping by multiple columns (creates a MultiIndex)</span>
grouped_multi = df.groupby([<span class="code-string">'Department'</span>, <span class="code-string">'Job_Title'</span>])

<span class="code-comment"># Once grouped, you must APPLY an operation to see results</span>
<span class="code-comment"># e.g., get the mean salary per department:</span>
avg_salary = df.groupby(<span class="code-string">'Department'</span>)[<span class="code-string">'Salary'</span>].mean()
            </code></pre>
        `
    },
    {
        title: "8. Aggregating with .agg() ('Combine into Summary')",
        content: `
            <p class="mb-4">After grouping data, <code>.agg()</code> (or <code>.aggregate()</code>) handles the <strong>"Apply-Combine"</strong> phases to create a summary table. It allows you to apply one or multiple aggregate functions (like sum, mean, max) to the groups.</p>

            <pre><code><span class="code-comment"># 1. Apply multiple standard functions to a specific column</span>
summary1 = df.groupby(<span class="code-string">'Dept'</span>)[<span class="code-string">'Salary'</span>].agg([<span class="code-string">'mean'</span>, <span class="code-string">'sum'</span>, <span class="code-string">'count'</span>])

<span class="code-comment"># 2. Apply different functions to different columns using a dictionary</span>
summary2 = df.groupby(<span class="code-string">'Dept'</span>).agg({
<span class="code-string">'Salary'</span>: <span class="code-string">'mean'</span>,       <span class="code-comment"># Mean salary</span>
<span class="code-string">'Age'</span>: [<span class="code-string">'min'</span>, <span class="code-string">'max'</span>],  <span class="code-comment"># Min and Max age</span>
<span class="code-string">'Employee_ID'</span>: <span class="code-string">'count'</span>  <span class="code-comment"># Number of employees</span>
})

<span class="code-comment"># 3. Custom aggregation with custom column names (Named Aggregation)</span>
summary3 = df.groupby(<span class="code-string">'Dept'</span>).agg(
Avg_Salary=(<span class="code-string">'Salary'</span>, <span class="code-string">'mean'</span>),
Max_Age=(<span class="code-string">'Age'</span>, <span class="code-string">'max'</span>)
)</code></pre>
        `
    },
    {
        title: "9. Transforming with .transform() ('Original Shape')",
        content: `
            <p class="mb-4">Unlike <code>.agg()</code>, which returns a summarized (smaller) dataframe, <code>.transform()</code> returns an object that is <strong>the same shape (same number of rows) as the original data</strong>.</p>
            <p class="mb-4">This is highly useful for broadcasting group-level calculations back to the individual rows without needing to perform a manual <code>pd.merge()</code>.</p>

            <pre><code><span class="code-comment"># Scenario: Calculate what percentage each employee contributes </span>
<span class="code-comment"># to their department's total salary.</span>

<span class="code-comment"># 1. Get the total salary per department broadcasted to every row</span>
df[<span class="code-string">'Dept_Total_Salary'</span>] = df.groupby(<span class="code-string">'Dept'</span>)[<span class="code-string">'Salary'</span>].transform(<span class="code-string">'sum'</span>)

<span class="code-comment"># 2. Perform row-level calculation</span>
df[<span class="code-string">'Pct_of_Dept_Total'</span>] = (df[<span class="code-string">'Salary'</span>] / df[<span class="code-string">'Dept_Total_Salary'</span>]) * <span class="code-keyword">100</span>

<span class="code-comment"># df maintains its original length, but now has group-level context!</span>
            </code></pre>
        `
    },
    {
        title: "10. Combining: pd.concat() & pd.merge()",
        content: `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 class="font-semibold text-lg text-blue-800 mb-2 border-b pb-1">pd.concat()</h4>
                    <p class="text-sm mb-3">Stacks DataFrames vertically (axis=0) or side-by-side (axis=1). Think "glueing" datasets together.</p>
                    <pre class="text-xs"><code><span class="code-comment"># Vertical Stack (Rows)</span>
res = pd.concat([df1, df2], ignore_index=<span class="code-keyword">True</span>)

<span class="code-comment"># Horizontal Stack (Columns)</span>
res = pd.concat([df1, df2], axis=<span class="code-keyword">1</span>)</code></pre>
                </div>
                <div>
                    <h4 class="font-semibold text-lg text-purple-800 mb-2 border-b pb-1">pd.merge()</h4>
                    <p class="text-sm mb-3">Database-style joins based on common columns or indices. Think "VLOOKUP" or "SQL JOIN".</p>
                    <pre class="text-xs"><code><span class="code-comment"># Inner Join on 'ID'</span>
res = pd.merge(df1, df2, on=<span class="code-string">'ID'</span>, how=<span class="code-string">'inner'</span>)

<span class="code-comment"># Left join with different column names</span>
res = pd.merge(df1, df2,
        left_on=<span class="code-string">'emp_id'</span>,
        right_on=<span class="code-string">'employeeId'</span>,
        how=<span class="code-string">'left'</span>)</code></pre>
                </div>
            </div>
        `
    },
    {
        title: "11. Reshaping: Pivot Tables & Melt",
        content: `
            <p class="mb-4 text-sm">Reshaping changes data between "Long" format (better for visualization/analysis) and "Wide" format (better for human reading).</p>

            <div class="space-y-4">
                <div class="bg-white p-4 rounded border border-slate-200">
                    <h4 class="font-semibold text-indigo-700 mb-1">pd.pivot_table() (Long to Wide)</h4>
                    <p class="text-xs text-slate-600 mb-2">Summarizes data like an Excel Pivot Table.</p>
                    <pre class="text-xs"><code><span class="code-comment"># Index becomes rows, columns become new columns</span>
pivot_df = df.pivot_table(
values=<span class="code-string">'Sales'</span>,
index=<span class="code-string">'Date'</span>,
columns=<span class="code-string">'City'</span>,
aggfunc=<span class="code-string">'sum'</span>
)</code></pre>
                </div>

                <div class="bg-white p-4 rounded border border-slate-200">
                    <h4 class="font-semibold text-teal-700 mb-1">pd.melt() (Wide to Long)</h4>
                    <p class="text-xs text-slate-600 mb-2">"Unpivots" columns into rows.</p>
                    <pre class="text-xs"><code><span class="code-comment"># id_vars: Columns to keep as identifiers</span>
<span class="code-comment"># value_vars: Columns to unpivot into rows</span>
melted_df = pd.melt(
df,
id_vars=[<span class="code-string">'Name'</span>],
value_vars=[<span class="code-string">'Jan_Sales'</span>, <span class="code-string">'Feb_Sales'</span>],
var_name=<span class="code-string">'Month'</span>,
value_name=<span class="code-string">'Revenue'</span>
)</code></pre>
                </div>
            </div>
        `
    },
    {
        title: "12. Final Code Sample: Putting it together",
        content: `
            <p class="mb-2">A complete sample showing a realistic data cleaning and transformation pipeline.</p>
            <pre style="max-height: 400px; overflow-y: auto;"><code><span class="code-keyword">import</span> pandas <span class="code-keyword">as</span> pd

<span class="code-comment"># 1. Load Data (Simulated)</span>
raw_data = {
<span class="code-string">'user_id'</span>: [<span class="code-keyword">1</span>, <span class="code-keyword">2</span>, <span class="code-keyword">3</span>, <span class="code-keyword">4</span>],
<span class="code-string">'signup_dt'</span>: [<span class="code-string">'2023-01-01'</span>, <span class="code-string">'2023-01-15'</span>, <span class="code-string">'2023-02-01'</span>, <span class="code-string">'2023-02-15'</span>],
<span class="code-string">'q1_spend'</span>: [<span class="code-keyword">100</span>, <span class="code-keyword">250</span>, <span class="code-keyword">50</span>, <span class="code-keyword">300</span>],
<span class="code-string">'q2_spend'</span>: [<span class="code-keyword">150</span>, <span class="code-keyword">200</span>, <span class="code-keyword">75</span>, <span class="code-keyword">350</span>],
<span class="code-string">'segment'</span>: [<span class="code-string">'A'</span>, <span class="code-string">'B'</span>, <span class="code-string">'A'</span>, <span class="code-string">'C'</span>]
}
df = pd.DataFrame(raw_data)

<span class="code-comment"># 2. Rename & Add Columns</span>
df = df.rename(columns={<span class="code-string">'signup_dt'</span>: <span class="code-string">'signup_date'</span>})
df[<span class="code-string">'total_spend'</span>] = df[<span class="code-string">'q1_spend'</span>] + df[<span class="code-string">'q2_spend'</span>]

<span class="code-comment"># 3. Apply Lambda logic</span>
df[<span class="code-string">'is_high_value'</span>] = df[<span class="code-string">'total_spend'</span>].apply(<span class="code-keyword">lambda</span> x: <span class="code-keyword">True</span> <span class="code-keyword">if</span> x > <span class="code-keyword">300</span> <span class="code-keyword">else</span> <span class="code-keyword">False</span>)

<span class="code-comment"># 4. Groupby & Transform (Calculate mean spend per segment to append back)</span>
df[<span class="code-string">'segment_avg_spend'</span>] = df.groupby(<span class="code-string">'segment'</span>)[<span class="code-string">'total_spend'</span>].transform(<span class="code-string">'mean'</span>)

<span class="code-comment"># 5. Melt Data for Visualization (Wide to Long)</span>
df_long = pd.melt(
df,
id_vars=[<span class="code-string">'user_id'</span>, <span class="code-string">'segment'</span>],
value_vars=[<span class="code-string">'q1_spend'</span>, <span class="code-string">'q2_spend'</span>],
var_name=<span class="code-string">'quarter'</span>,
value_name=<span class="code-string">'spend_amount'</span>
)

<span class="code-function">print</span>(<span class="code-string">"Data Pipeline Complete!"</span>)
</code></pre>
        `
    }
];

let currentSlide = 0;
const totalSlides = slidesData.length;

const container = document.getElementById('slides-container');
const btnNext = document.getElementById('btn-next');
const btnBack = document.getElementById('btn-back');
const progressIndicator = document.getElementById('progress-indicator');
const paginationDots = document.getElementById('pagination-dots');

// Function to render all slides into the DOM
function initSlides() {
    slidesData.forEach((slide, index) => {
        // Create Slide Element
        const slideDiv = document.createElement('div');
        slideDiv.className = `slide ${index === 0 ? 'active' : ''}`;
        slideDiv.id = `slide-${index}`;

        // Construct inner HTML
        slideDiv.innerHTML = `
            <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-10 mb-8 w-full max-w-4xl mx-auto">
                <h2 class="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-100 pb-3">${slide.title}</h2>
                <div class="prose prose-slate max-w-none text-slate-700">
                    ${slide.content}
                </div>
            </div>
        `;
        container.appendChild(slideDiv);

        // Create Pagination Dot
        const dot = document.createElement('div');
        dot.className = `w-2 h-2 rounded-full transition-colors duration-200 ${index === 0 ? 'bg-blue-600' : 'bg-slate-300'}`;
        dot.id = `dot-${index}`;
        paginationDots.appendChild(dot);
    });
    updateUI();
}

function goToSlide(newIndex) {
    if (newIndex < 0 || newIndex >= totalSlides || newIndex === currentSlide) return;

    const currentElement = document.getElementById(`slide-${currentSlide}`);
    const newElement = document.getElementById(`slide-${newIndex}`);

    // Determine animation direction
    if (newIndex > currentSlide) {
        // Moving forward
        currentElement.classList.remove('active');
        currentElement.classList.add('prev-out');

        newElement.classList.remove('next-out', 'prev-out');
        newElement.classList.add('active');
    } else {
        // Moving backward
        currentElement.classList.remove('active');
        currentElement.classList.add('next-out');

        newElement.classList.remove('next-out', 'prev-out');
        newElement.classList.add('active');
    }

    // Update dots
    document.getElementById(`dot-${currentSlide}`).classList.replace('bg-blue-600', 'bg-slate-300');
    document.getElementById(`dot-${newIndex}`).classList.replace('bg-slate-300', 'bg-blue-600');

    currentSlide = newIndex;
    updateUI();

    // Scroll to top of container when changing slide
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateUI() {
    // Update button states
    btnBack.disabled = currentSlide === 0;

    if (currentSlide === totalSlides - 1) {
        btnNext.innerHTML = `Finish <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`;
        btnNext.classList.replace('bg-blue-600', 'bg-green-600');
        btnNext.classList.replace('hover:bg-blue-700', 'hover:bg-green-700');
    } else {
        btnNext.innerHTML = `Next <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>`;
        btnNext.classList.replace('bg-green-600', 'bg-blue-600');
        btnNext.classList.replace('hover:bg-green-700', 'hover:bg-blue-700');
    }

    // Update Header Text
    progressIndicator.innerText = `Page ${currentSlide + 1} / ${totalSlides}`;
}

btnNext.addEventListener('click', () => {
    if (currentSlide < totalSlides - 1) {
        goToSlide(currentSlide + 1);
    } else {
        currentSlide.disabled = true;
        // Handle Finish state (loop back to start or show a message)
        // alert("You have completed the Pandas Data Manipulation Guide!");
        // goToSlide(0);
    }
});

btnBack.addEventListener('click', () => {
    if (currentSlide > 0) {
        goToSlide(currentSlide - 1);
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        if (currentSlide < totalSlides - 1) goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft') {
        if (currentSlide > 0) goToSlide(currentSlide - 1);
    }
});

// Initialize on load
window.onload = initSlides;