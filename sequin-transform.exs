def transform(action, record, changes, metadata) do
  record
  |> Map.update!("price", fn
    %Decimal{} = d -> Decimal.to_float(d)
    other -> other
  end)
  |> Map.update!("postageCost", fn
    %Decimal{} = d -> Decimal.to_float(d)
    other -> other
  end)
end