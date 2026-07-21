import { DeviceSelector, type DeviceKind } from "./DeviceSelector";

export function TutorialHeader({
  title,
  description,
  device,
  options,
  onDeviceChange,
}: {
  title: string;
  description: string;
  device: DeviceKind;
  options: DeviceKind[];
  onDeviceChange: (device: DeviceKind) => void;
}) {
  return (
    <header className="animate-fade-up mb-12 text-center">
      <h1 className="mb-4 text-4xl font-extrabold leading-tight text-foreground lg:text-5xl">{title}</h1>
      <p className="mx-auto mb-6 max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground">
        {description}
      </p>
      <p className="mb-6 text-base text-muted-foreground">Escolha seu sistema para ver o passo a passo.</p>
      <DeviceSelector value={device} options={options} onChange={onDeviceChange} />
    </header>
  );
}
