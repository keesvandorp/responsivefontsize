export function DemoContent() {
  return (
    <div className="h-full w-full overflow-auto" style={{ containerType: "size" }}>
      <div className="flex min-h-full w-full flex-col items-center justify-center gap-[2cqmin] p-[3cqmin]">
        <h1 className="text-center font-bold leading-[0.9] tracking-tight text-[max(12px,8cqmin)]">
          Resize Me
        </h1>
        <p className="text-center leading-[1.3] text-muted-foreground text-[max(10px,3.5cqmin)]">
          font-size scales with the smallest container dimension
        </p>

        <div className="flex w-full max-w-[95%] flex-col gap-[1.5cqmin]">
          <div className="rounded-[1cqmin] border bg-background p-[2cqmin]">
            <p className="mb-[0.8cqmin] font-semibold text-[max(8px,2.8cqmin)]">
              Vanilla CSS
            </p>
            <pre className="font-mono text-[max(7px,2.2cqmin)] leading-[1.5] text-muted-foreground">
              <code>{`.container {
  container-type: size;
}
.title {
  font-size: max(12px, 8cqmin);
}
.text {
  font-size: max(10px, 3.5cqmin);
}`}</code>
            </pre>
          </div>

          <div className="rounded-[1cqmin] border bg-background p-[2cqmin]">
            <p className="mb-[0.8cqmin] font-semibold text-[max(8px,2.8cqmin)]">
              Tailwind CSS
            </p>
            <pre className="font-mono text-[max(7px,2.2cqmin)] leading-[1.5] text-muted-foreground">
              <code>{`<div style="container-type: size">
  <h1 class="text-[max(12px,8cqmin)]">
    Title
  </h1>
  <p class="text-[max(10px,3.5cqmin)]">
    Body text
  </p>
</div>`}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
