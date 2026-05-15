import pandas  as pd


def clean_dataset(file):
    df = pd.read_csv(file)

    df.drop_duplicates(inplace=True)

    df.fillna(0, inplace=True)

    return df